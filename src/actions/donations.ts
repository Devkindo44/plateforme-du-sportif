"use server"

import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { createDonationIntent } from "@/lib/stripe"
import { revalidatePath } from "next/cache"
import { z } from "zod"

const schema = z.object({
  amountCents: z.number().int().min(100).max(1_000_000),
  currency: z.string().length(3),
  message: z.string().max(500).optional(),
  isAnonymous: z.boolean().optional(),
  fundingGoalId: z.string().optional(),
})

/** Fan : crée un don et renvoie le clientSecret Stripe pour confirmation côté client. */
export async function startDonation(input: {
  amountCents: number
  currency: string
  message?: string
  isAnonymous?: boolean
  fundingGoalId?: string
}) {
  const parsed = schema.safeParse(input)
  if (!parsed.success) return { error: "Montant invalide (min 1 €)." }

  const session = await auth()
  const data = parsed.data

  const donation = await prisma.donation.create({
    data: {
      userId: session?.user?.id ?? null,
      amount: data.amountCents,
      currency: data.currency,
      message: data.message || null,
      isAnonymous: data.isAnonymous ?? false,
      fundingGoalId: data.fundingGoalId || null,
      status: "PENDING",
    },
  })

  const clientSecret = await createDonationIntent(
    session?.user?.id ?? null,
    data.amountCents,
    data.currency,
    { donationId: donation.id },
  )

  return { donationId: donation.id, clientSecret }
}

/** Mur des soutiens : dons réussis, anonymisés si demandé. */
export async function getWallOfSupport() {
  const donations = await prisma.donation.findMany({
    where: { status: "SUCCEEDED" },
    orderBy: { createdAt: "desc" },
    take: 20,
    include: { user: { select: { name: true, email: true } } },
  })
  return donations.map((d) => ({
    id: d.id,
    name: d.isAnonymous ? "Anonyme" : d.user?.name || d.user?.email || d.email || "Anonyme",
    amount: d.amount,
    currency: d.currency,
    message: d.message,
    createdAt: d.createdAt,
  }))
}

export async function revalidateDonations() {
  revalidatePath("/fr/dons")
  revalidatePath("/en/dons")
  revalidatePath("/es/dons")
  revalidatePath("/it/dons")
  return { ok: true }
}
