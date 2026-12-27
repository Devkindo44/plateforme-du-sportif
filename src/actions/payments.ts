// ============================================================
//  Server Actions — abonnements & dons (localisées)
// ============================================================
"use server"

import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { createCheckoutSession, createBillingPortal } from "@/lib/stripe"
import { redirect } from "next/navigation"

const PRICES: Record<string, string> = {
  // Remplacez par vos vrais price_ id Stripe (mode Test)
  price_gold_monthly: "price_1Ur0RiAaehcrFFPfyrCTMGyZ",
  price_premium_monthly: "price_1Ur0USAaehcrFFPfOmNqLFSG",
}

export async function subscribe(priceId: string) {
  const session = await auth()
  if (!session?.user?.id) {
    redirect("/fr/auth/connexion")
  }

  const origin = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"
  const price = PRICES[priceId] ?? priceId
  const url = await createCheckoutSession(
    session.user.id,
    price,
    `${origin}/fr/abonnement/succes?session_id={CHECKOUT_SESSION_ID}`,
    `${origin}/fr/abonnement`,
  )
  redirect(url)
}

export async function manageSubscription() {
  const session = await auth()
  if (!session?.user?.id) {
    redirect("/fr/auth/connexion")
  }
  const origin = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"
  const url = await createBillingPortal(session.user.id, `${origin}/fr/abonnement`)
  redirect(url)
}

export async function startDonation(input: {
  amountCents: number
  currency: string
  message?: string
  isAnonymous?: boolean
  fundingGoalId?: string
}) {
  const session = await auth()
  const donation = await prisma.donation.create({
    data: {
      userId: session?.user?.id ?? null,
      amount: input.amountCents,
      currency: input.currency,
      message: input.message,
      isAnonymous: input.isAnonymous ?? false,
      fundingGoalId: input.fundingGoalId,
      status: "PENDING",
    },
  })
  return { donationId: donation.id }
}