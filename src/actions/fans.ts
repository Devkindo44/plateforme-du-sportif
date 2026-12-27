"use server"

import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"

async function requireAdmin(locale: string) {
  const session = await auth()
  if (
    !session?.user ||
    !["SUPER_ADMIN", "EDITOR", "MODERATOR"].includes(session.user.role)
  ) {
    redirect(`/${locale}/auth/connexion`)
  }
  return session.user
}

/** Change le tier d'un fan. */
export async function setUserTier(formData: FormData) {
  const locale = String(formData.get("locale") ?? "fr")
  await requireAdmin(locale)

  const userId = String(formData.get("userId") ?? "")
  const tier = String(formData.get("tier") ?? "")
  if (!userId || !["FREE", "GOLD", "PREMIUM"].includes(tier)) return

  await prisma.user.update({
    where: { id: userId },
    data: { tier: tier as "FREE" | "GOLD" | "PREMIUM" },
  })
  revalidatePath(`/${locale}/admin/fans`)
}

/** Bannit ou réhabilite un fan. */
export async function toggleBan(formData: FormData) {
  const locale = String(formData.get("locale") ?? "fr")
  await requireAdmin(locale)

  const userId = String(formData.get("userId") ?? "")
  const banned = formData.get("banned") === "true"
  if (!userId) return

  await prisma.user.update({
    where: { id: userId },
    data: {
      banned: !banned,
      banReason: !banned ? String(formData.get("banReason") ?? "") || null : null,
    },
  })
  revalidatePath(`/${locale}/admin/fans`)
}

/** Change le rôle (super-admin, éditeur, modérateur, coach, fan). */
export async function setUserRole(formData: FormData) {
  const locale = String(formData.get("locale") ?? "fr")
  const admin = await requireAdmin(locale)
  if (admin.role !== "SUPER_ADMIN") return // seul un super-admin change les rôles

  const userId = String(formData.get("userId") ?? "")
  const role = String(formData.get("role") ?? "")
  const ROLES: string[] = ["SUPER_ADMIN", "EDITOR", "MODERATOR", "COACH", "FAN"]

  if (!userId || !ROLES.includes(role)) return

  await prisma.user.update({
    where: { id: userId },
    data: { role: role as "SUPER_ADMIN" | "EDITOR" | "MODERATOR" | "COACH" | "FAN" },
  })
  revalidatePath(`/${locale}/admin/fans`)
}
