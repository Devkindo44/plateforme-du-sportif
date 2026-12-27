import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { t, path } from "@/lib/i18n"
import { postComment } from "@/actions/comments"
import Link from "next/link"

export default async function Comments({
  entityType,
  entityId,
  locale,
  ok,
  basePath = "",
}: {
  entityType: string
  entityId: string
  locale: string
  ok?: string
  basePath?: string
}) {
  const session = await auth()
  const comments = await prisma.comment.findMany({
    where: { entityType, entityId, status: "APPROVED" },
    orderBy: { createdAt: "asc" },
    include: { user: { select: { name: true, email: true, tier: true } } },
  })

  const tierOf = (tier: string) =>
    tier === "PREMIUM" ? t(locale, "tier_premium")
    : tier === "GOLD" ? t(locale, "tier_gold")
    : t(locale, "tier_free")

  return (
    <section className="mt-8" id="commentaires">
      <h3 className="text-lg font-bold">
        {t(locale, "commentaires")} ({comments.length})
      </h3>

      {ok === "commentaire" && (
        <p className="mt-3 rounded-lg bg-green-50 px-4 py-3 text-sm font-medium text-green-700">
          Commentaire envoyé — il sera publié après modération.
        </p>
      )}

      {comments.length === 0 ? (
        <p className="mt-3 text-sm text-neutral-500">{t(locale, "aucun_commentaire")}</p>
      ) : (
        <ul className="mt-4 space-y-3">
          {comments.map((c) => (
            <li key={c.id} className="rounded-lg border border-neutral-200 p-4">
              <p className="text-sm text-neutral-500">
                {c.user.name || c.user.email}{" "}
                <span className="ms-1 rounded-full bg-brand-50 px-2 py-0.5 text-xs text-brand-700">
                  {tierOf(c.user.tier)}
                </span>
              </p>
              <p className="mt-2 whitespace-pre-wrap">{c.body}</p>
            </li>
          ))}
        </ul>
      )}

      {session?.user ? (
        <form action={postComment} className="mt-6">
          <input type="hidden" name="entityType" value={entityType} />
          <input type="hidden" name="entityId" value={entityId} />
          <input
            type="hidden"
            name="redirectTo"
            value={`/${locale}${basePath}?ok=commentaire#commentaires`}
          />

          <label className="block">
            <span className="text-sm font-medium">{t(locale, "ajouter_commentaire")}</span>
            <textarea
              name="body"
              required
              rows={3}
              className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2"
            />
          </label>
          <p className="mt-2 text-xs text-neutral-500">{t(locale, "commentaire_moderation")}</p>
          <button className="mt-3 rounded-lg bg-brand-700 px-5 py-2 font-semibold text-white hover:bg-brand-600">
            {t(locale, "envoyer")}
          </button>
        </form>
      ) : (
        <p className="mt-6 text-sm text-neutral-600">
          <Link href={path(locale, "/auth/connexion")} className="text-brand-700 underline">
            {t(locale, "se_connecter")}
          </Link>{" "}
          — {t(locale, "connectez_vous_commenter")}
        </p>
      )}
    </section>
  )
}
