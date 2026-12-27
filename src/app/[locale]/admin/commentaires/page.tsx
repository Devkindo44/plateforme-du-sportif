import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { redirect } from "next/navigation"
import { t, path } from "@/lib/i18n"
import { moderateComment } from "@/actions/comments"

const STATUS_LABEL: Record<string, string> = {
  PENDING: "En attente",
  APPROVED: "Approuvé",
  HIDDEN: "Masqué",
  DELETED: "Supprimé",
}

export default async function AdminCommentairesPage({
  params,
  searchParams,
}: {
  params: { locale: string }
  searchParams: { done?: string }
}) {
  const locale = params.locale
  const session = await auth()
  const user = session?.user
  if (!user || !["SUPER_ADMIN", "EDITOR", "MODERATOR"].includes(user.role)) {
    redirect(path(locale, "/auth/connexion"))
  }

  const comments = await prisma.comment.findMany({
    orderBy: { createdAt: "desc" },
    include: { user: { select: { name: true, email: true, tier: true } } },
  })
  const pending = comments.filter((c) => c.status === "PENDING")

  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-3xl font-black">{t(locale, "moderation")}</h1>
        <a href={path(locale, "/admin")} className="text-sm text-neutral-500 hover:text-neutral-800">
          ← {t(locale, "dashboard")}
        </a>
      </div>

      {searchParams.done && (
        <p className="mt-4 rounded-lg bg-green-50 px-4 py-3 text-sm font-medium text-green-700">
          {searchParams.done === "approuve" && "Commentaire approuvé."}
          {searchParams.done === "masque" && "Commentaire masqué."}
          {searchParams.done === "supprime" && "Commentaire supprimé."}
        </p>
      )}

      <p className="mt-4 text-neutral-600">
        {pending.length} / {comments.length}
      </p>

      {comments.length === 0 ? (
        <p className="mt-8 rounded-lg bg-neutral-100 px-5 py-4 text-sm text-neutral-600">
          {t(locale, "aucun_commentaire")}
        </p>
      ) : (
        <ul className="mt-8 space-y-4">
          {comments.map((c) => (
            <li key={c.id} className="rounded-xl border border-neutral-200 p-5">
              <div className="flex items-center justify-between gap-4">
                <p className="text-sm text-neutral-500">
                  {c.user.name || c.user.email} · {c.user.tier} · {c.entityType}:{c.entityId}
                </p>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-medium ${
                    c.status === "PENDING"
                      ? "bg-yellow-100 text-yellow-700"
                      : c.status === "APPROVED"
                      ? "bg-green-100 text-green-700"
                      : "bg-neutral-100 text-neutral-600"
                  }`}
                >
                  {STATUS_LABEL[c.status] ?? c.status}
                </span>
              </div>
              <p className="mt-3 whitespace-pre-wrap">{c.body}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <form action={moderateComment}>
                  <input type="hidden" name="locale" value={locale} />
                  <input type="hidden" name="commentId" value={c.id} />
                  <input type="hidden" name="action" value="APPROVED" />
                  <button className="rounded-lg bg-green-600 px-4 py-1.5 text-sm font-medium text-white hover:bg-green-500">
                    Approuver
                  </button>
                </form>
                <form action={moderateComment}>
                  <input type="hidden" name="locale" value={locale} />
                  <input type="hidden" name="commentId" value={c.id} />
                  <input type="hidden" name="action" value="HIDDEN" />
                  <button className="rounded-lg border border-neutral-300 px-4 py-1.5 text-sm font-medium text-neutral-700 hover:bg-neutral-100">
                    Masquer
                  </button>
                </form>
                <form action={moderateComment}>
                  <input type="hidden" name="locale" value={locale} />
                  <input type="hidden" name="commentId" value={c.id} />
                  <input type="hidden" name="action" value="DELETED" />
                  <button className="rounded-lg border border-red-300 px-4 py-1.5 text-sm font-medium text-red-600 hover:bg-red-50">
                    Supprimer
                  </button>
                </form>
              </div>
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}
