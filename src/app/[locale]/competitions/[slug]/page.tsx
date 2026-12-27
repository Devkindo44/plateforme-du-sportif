import { notFound } from "next/navigation"
import { prisma } from "@/lib/prisma"
import { getViewerTier, tierRank } from "@/lib/tier"
import { t, path, translatedTitle } from "@/lib/i18n"
import Link from "next/link"
import Comments from "@/components/comments"

export default async function CompetitionPage({
  params,
  searchParams,
}: {
  params: { locale: string; slug: string }
  searchParams: { ok?: string }
}) {

  const { locale, slug } = params

  const competition = await prisma.competition.findUnique({
    where: { slug },
    include: { media: { orderBy: { sort: "asc" } } },
  })

  if (!competition) notFound()

  const userTier = await getViewerTier()
  const accessibleMedia = competition.media.filter(
    (m) => tierRank(userTier) >= tierRank(m.accessTier),
  )
  const lockedCount = competition.media.length - accessibleMedia.length
  const displayTitle = await translatedTitle(
  "competition",
  competition.id,
  locale,
  competition.title,
)


  return (
    <main className="mx-auto max-w-4xl px-6 py-12">
      <Link href={path(locale, "/")} className="text-sm text-neutral-500 hover:text-neutral-800">
        ← {t(locale, "accueil")}
      </Link>

      <header className="mt-6">
        <h1 className="font-display text-4xl font-black">{displayTitle}</h1>
        <p className="mt-2 text-neutral-600">
          {competition.date
            ? new Date(competition.date).toLocaleDateString(locale, {
                day: "numeric",
                month: "long",
                year: "numeric",
              })
            : t(locale, "date_a_venir")}
          {competition.location ? ` · ${competition.location}` : ""}
        </p>
        {competition.result && (
          <p className="mt-1 text-neutral-700">
            {t(locale, "resultat")} : <strong>{competition.result}</strong>
          </p>
        )}
        {competition.externalUrl && (
          <a
            href={competition.externalUrl}
            className="mt-4 inline-block rounded-lg bg-brand-700 px-5 py-2.5 font-semibold text-white hover:bg-brand-600"
          >
            {t(locale, "voir_competition")}
          </a>
        )}
      </header>

      <section className="mt-10">
        <h2 className="text-xl font-bold">
          {t(locale, "medias")} ({accessibleMedia.length})
        </h2>

        {accessibleMedia.length === 0 ? (
          <p className="mt-3 text-neutral-500">{t(locale, "aucun_media")}</p>
        ) : (
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {accessibleMedia.map((m) => (
              <div key={m.id} className="overflow-hidden rounded-xl border border-neutral-200">
                {m.thumbnailUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={m.thumbnailUrl}
                    alt={m.title ?? ""}
                    className="aspect-video w-full object-cover"
                  />
                ) : (
                  <div className="flex aspect-video w-full items-center justify-center bg-neutral-100 text-neutral-400">
                    {m.type === "VIDEO" ? "Vidéo" : "Photo"}
                  </div>
                )}
                <div className="p-4">
                  <p className="font-medium">{m.title || "(sans titre)"}</p>
                  <a
                    href={m.url}
                    className="mt-2 inline-block text-sm font-medium text-brand-700 underline"
                  >
                    Ouvrir
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}

        {lockedCount > 0 && (
          <div className="mt-6 rounded-lg bg-neutral-100 px-5 py-4 text-sm text-neutral-700">
            {lockedCount} {t(locale, "medias_reserves")}{" "}
            <Link
              href={path(locale, "/abonnement")}
              className="font-medium text-brand-700 underline"
            >
              {t(locale, "passer_gold")}
            </Link>
          </div>
        )}
      </section>

                <Comments
        entityType="competition"
        entityId={competition.id}
        locale={locale}
        ok={searchParams.ok}
        basePath={`/competitions/${competition.slug}`}
      />


    </main>
  )
}