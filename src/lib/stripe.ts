import Stripe from "stripe"
import { prisma } from "@/lib/prisma"

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error("STRIPE_SECRET_KEY manquant")
}

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2024-06-20",
})

export async function getOrCreateStripeCustomer(userId: string) {
  const user = await prisma.user.findUnique({ where: { id: userId } })
  if (!user) throw new Error("Utilisateur introuvable")
  if (user.stripeCustomerId) return user.stripeCustomerId

  const customer = await stripe.customers.create({
    email: user.email,
    metadata: { userId },
  })
  await prisma.user.update({
    where: { id: userId },
    data: { stripeCustomerId: customer.id },
  })
  return customer.id
}

export async function createCheckoutSession(
  userId: string,
  priceId: string,
  successUrl: string,
  cancelUrl: string,
) {
  const customerId = await getOrCreateStripeCustomer(userId)
  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    customer: customerId,
    line_items: [{ price: priceId, quantity: 1 }],
    success_url: successUrl,
    cancel_url: cancelUrl,
    allow_promotion_codes: true,
    metadata: { userId },
    // Recopié sur l'abonnement : sans ceci, customer.subscription.* arrive sans userId
    subscription_data: {
      metadata: { userId },
    },
  })
  return session.url!
}

export async function createBillingPortal(userId: string, returnUrl: string) {
  const customerId = await getOrCreateStripeCustomer(userId)
  const portal = await stripe.billingPortal.sessions.create({
    customer: customerId,
    return_url: returnUrl,
  })
  return portal.url
}

export async function createDonationIntent(
  userId: string | null,
  amountCents: number,
  currency: string,
  metadata?: Record<string, string>,
): Promise<string> {
  const customerId = userId ? await getOrCreateStripeCustomer(userId) : undefined

  const intent = await stripe.paymentIntents.create({
    amount: amountCents,
    currency,
    customer: customerId,
    metadata,
    automatic_payment_methods: { enabled: true },
  })

  if (!intent.client_secret) {
    throw new Error("Stripe n'a pas renvoyé de client_secret")
  }
  return intent.client_secret
}
