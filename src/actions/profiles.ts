"use server"

import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"

const str = (formData: FormData, key: string) =>
  String(formData.get(key) ?? "").trim() || null

/** Le joueur enregistre ou met à jour sa propre fiche. */
export async function saveAthleteProfile(formData: FormData) {
  const session = await auth()
  const locale = String(formData.get("locale") ?? "fr")
  const userId = session?.user?.id
  if (!userId) redirect(`/${locale}/auth/connexion`)

  const data = {
    photoUrl: str(formData, "photoUrl"),
    sport: str(formData, "sport"),
    club: str(formData, "club"),
    position: str(formData, "position"),
    category: str(formData, "category"),
    city: str(formData, "city"),
    country: str(formData, "country"),
    presentation: str(formData, "presentation"),
    goals: str(formData, "goals"),
    expectations: str(formData, "expectations"),
    instagram: str(formData, "instagram"),
    tiktok: str(formData, "tiktok"),
    youtube: str(formData, "youtube"),
    website: str(formData, "website"),
    federationUrl: str(formData, "federationUrl"),
    highlightUrl: str(formData, "highlightUrl"),
    published: formData.get("published") === "on",
  }

  await prisma.athleteProfile.upsert({
    where: { userId },
    update: data,
    create: { userId, ...data },
  })

  revalidatePath(`/${locale}/mon-profil`)
  revalidatePath(`/${locale}/coach`)
  redirect(`/${locale}/mon-profil?saved=1`)
}

/** Le coach enregistre sa fiche. */
export async function saveCoachProfile(formData: FormData) {
  const session = await auth()
  const locale = String(formData.get("locale") ?? "fr")
  const userId = session?.user?.id
  if (!userId) redirect(`/${locale}/auth/connexion`)

  const data = {
    photoUrl: str(formData, "photoUrl"),
    organization: str(formData, "organization"),
    sport: str(formData, "sport"),
    role: str(formData, "role"),
    city: str(formData, "city"),
    country: str(formData, "country"),
    bio: str(formData, "bio"),
    website: str(formData, "website"),
  }

  await prisma.coachProfile.upsert({
    where: { userId },
    update: data,
    create: { userId, ...data },
  })

  revalidatePath(`/${locale}/coach`)
  redirect(`/${locale}/coach?saved=1`)
}
