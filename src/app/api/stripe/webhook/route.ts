import { NextRequest, NextResponse } from "next/server"
import { stripe } from "@/lib/stripe"
import { prisma } from "@/lib/prisma"
import type Stripe from "stripe"

const WEBHOOK_SECRET = process.env.STRIPE_WEBHOOK_SECRET!

function mapStripeStatus(
  s: string,
): "INCOMPLETE" | "ACTIVE" | "PAST_DUE" | "CANCELED" | "UNPAID" | "TRIALING" {
  switch (s) {
    case "active":
      return "ACTIVE"
    case "trialing":
      return "TRIALING"
    case "past_due":
      return "PAST_DUE"
    case "canceled":
    case "unpaid":
      return "UNPAID"
    case "incomplete_expired":
      return "INCOMPLETE"
    default:
      return "INCOMPLETE"
  }
}

// Vos vrais price_ id (mode Test)
function tierFromPrice(priceId: string): "GOLD" | "PREMIUM" | null {
  const map: Record<string, "GOLD" | "PREMIUM"> = {
    price_1Ur0RiAaehcrFFPfyrCTMGyZ: "GOLD",
    price_1Ur0USAaehcrFFPfOmNqLFSG: "PREMIUM",
  }
  return map[priceId] ?? null
}

/**
 * Retrouve l'utilisateur : d'abord via le metadata, sinon via le
 * stripeCustomerId enregistré (couvre les abonnements créés sans metadata).
 */
async function resolveUserId(sub: Stripe.Subscription): Promise<string | null> {
  if (sub.metadata.userId) return sub.metadata.userId
  if (!sub.customer) return null

  const user = await prisma.user.findFirst({
    where: { stripeCustomerId: String(sub.customer) },
    select: { id: true },
  })
  return user?.id ?? null
}

export async function POST(req: NextRequest) {
  const body = await req.text()
  const signature = req.headers.get("stripe-signature")

  let event: Stripe.Event
  try {
    if (!signature) throw new Error("Signature absente")
    event = stripe.webhooks.constructEvent(body, signature, WEBHOOK_SECRET)
  } catch (err) {
    return NextResponse.json(
      { error: `Signature invalide : ${(err as Error).message}` },
      { status: 400 },
    )
  }

  try {
    switch (event.type) {
      case "customer.subscription.created":
      case "customer.subscription.updated": {
        const sub = event.data.object as Stripe.Subscription
        const userId = await resolveUserId(sub)
        if (!userId) break

        const priceId = sub.items.data[0]?.price.id
        const tier = priceId ? tierFromPrice(priceId) : null

        await prisma.subscription.upsert({
          where: { stripeSubscriptionId: sub.id },
          update: {
            status: mapStripeStatus(sub.status),
            tier: tier ?? undefined,
            currentPeriodStart: sub.current_period_start
              ? new Date(sub.current_period_start * 1000)
              : undefined,
            currentPeriodEnd: sub.current_period_end
              ? new Date(sub.current_period_end * 1000)
              : undefined,
            cancelAtPeriodEnd: sub.cancel_at_period_end,
          },
          create: {
            stripeSubscriptionId: sub.id,
            userId,
            stripePriceId: priceId ?? "",
            tier: tier ?? "GOLD",
            status: mapStripeStatus(sub.status),
          },
        })

        if (sub.status === "active" || sub.status === "trialing") {
          await prisma.user.update({
            where: { id: userId },
            data: { tier: tier ?? "GOLD" },
          })
        }
        break
      }

      case "customer.subscription.deleted": {
        const sub = event.data.object as Stripe.Subscription
        const userId = await resolveUserId(sub)
        if (!userId) break

        await prisma.subscription.updateMany({
          where: { stripeSubscriptionId: sub.id },
          data: { status: "CANCELED" },
        })

        const active = await prisma.subscription.count({
          where: { userId, status: { in: ["ACTIVE", "TRIALING"] } },
        })
        if (active === 0) {
          await prisma.user.update({
            where: { id: userId },
            data: { tier: "FREE" },
          })
        }
        break
      }

      case "payment_intent.succeeded": {
        const intent = event.data.object as Stripe.PaymentIntent
        const donationId = intent.metadata.donationId
        if (!donationId) break

        await prisma.donation.update({
          where: { id: donationId },
          data: { status: "SUCCEEDED", stripePaymentIntentId: intent.id },
        })

        const donation = await prisma.donation.findUnique({
          where: { id: donationId },
        })
        if (donation?.fundingGoalId) {
          await prisma.fundingGoal.update({
            where: { id: donation.fundingGoalId },
            data: { raisedAmount: { increment: donation.amount } },
          })
        }
        break
      }

      case "payment_intent.payment_failed": {
        const intent = event.data.object as Stripe.PaymentIntent
        const donationId = intent.metadata.donationId
        if (!donationId) break
        await prisma.donation.update({
          where: { id: donationId },
          data: { status: "FAILED" },
        })
        break
      }
    }

    return NextResponse.json({ received: true })
  } catch (err) {
    console.error("Erreur webhook :", err)
    return NextResponse.json({ error: "Handler failed" }, { status: 500 })
  }
}
