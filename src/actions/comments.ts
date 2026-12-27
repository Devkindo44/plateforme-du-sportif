// ============================================================
//  Server Actions — commentaires (avec revalidation localisée)
// ============================================================
"use server"

import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { z } from "zod"
import { headers } from "next/headers"
import { checkRateLimit, clientIp } from "@/lib/rate-limit"

const schema = z.object({
  body: z.string().trim().min(1).max(1000),
})

export async function postComment(formData: FormData) {
  const ip = clientIp(await headers())
  const { ok } = checkRateLimit(ip, "comment")
  if (!ok) return { error: "Trop de commentaires. Patientez un instant." }

  const session = await auth()
  if (!session?.user?.id) redirect("/fr/auth/connexion")
  if (session.user.banned) return { error: "Compte suspendu." }

  const entityType = String(formData.get("entityType") ?? "")
  const entityId = String(formData.get("entityId") ?? "")
  const body = String(formData.get("body") ?? "")
  const parentId = formData.get("parentId")
  const redirectTo = String(formData.get("redirectTo") ?? "/fr")

  const parsed = schema.safeParse({ body })
  if (!parsed.success) return { error: "Commentaire vide ou trop long." }

  await prisma.comment.create({
    data: {
      userId: session.user.id,
      entityType,
      entityId,
      body: parsed.data.body,
      parentId: parentId ? String(parentId) : null,
      status: "PENDING",
    },
  })

  revalidatePath("/fr")
  revalidatePath("/en")
  revalidatePath("/es")
  revalidatePath("/it")

  // L'URL contient déjà « ?ok=commentaire » avant l'ancre : voir comments.tsx
  redirect(redirectTo)
}

export async function moderateComment(formData: FormData) {
  const session = await auth()
  if (!session?.user || !["SUPER_ADMIN", "EDITOR", "MODERATOR"].includes(session.user.role)) {
    redirect("/fr/auth/connexion")
  }

  const locale = String(formData.get("locale") ?? "fr")
  const commentId = String(formData.get("commentId") ?? "")
  const action = String(formData.get("action") ?? "")

  if (action === "DELETED") {
    await prisma.comment.delete({ where: { id: commentId } })
  } else if (action === "APPROVED" || action === "HIDDEN") {
    await prisma.comment.update({ where: { id: commentId }, data: { status: action } })
  }

  revalidatePath("/fr/admin/commentaires")
  revalidatePath("/en/admin/commentaires")
  revalidatePath("/es/admin/commentaires")
  revalidatePath("/it/admin/commentaires")

  const done = action === "APPROVED" ? "approuve" : action === "HIDDEN" ? "masque" : "supprime"
  redirect(`/${locale}/admin/commentaires?done=${done}`)
}

