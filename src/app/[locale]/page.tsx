import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { getViewerTier, tierRank } from "@/lib/tier"
import { t, path, translatedTitles } from "@/lib/i18n"
import Link from "next/link"


export default async function HomePage({
  params,
}: {
  params: { locale: string }
}) {
  const locale = params.locale
  const session = await auth()
  const competitions = await prisma.competition.findMany({
    orderBy: { date: "desc" },
    take: 6,
  })
  const viewerTier = await getViewerTier()
  const titles = await translatedTitles(
  "competition",
  competitions.map((c) => c.id),
  locale,
)


  const tierLabel = (tierKey: string) => t(locale, tierKey)

  return (
    <main className="min-h-screen">
      {/* HERO */}
      <section className="relative bg-brand-700 text-white">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-white/70">
            {t(locale, "hero_sur")}
          </p>
          <h1 className="font-display text-5xl font-black leading-tight md:text-6xl">
            {t(locale, "hero_titre")}
            <br />
            {t(locale, "hero_titre2")}
          </h1>
          <p className="mt-6 max-w-xl text-lg text-white/80">{t(locale, "hero_sous")}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href={path(locale, "/abonnement")}
              className="rounded-lg bg-white px-6 py-3 font-semibold text-brand-700 hover:bg-white/90"
            >
              {t(locale, "devenir_fan")}
            </Link>
            {!session?.user ? (
              <Link
                href={path(locale, "/auth/connexion")}
                className="rounded-lg border border-white/40 px-6 py-3 font-semibold text-white hover:bg-white/10"
              >
                
                {t(locale, "se_connecter")}
              </Link>
            ) : (
              <span className="px-6 py-3 font-semibold text-white/80">
                {t(locale, "connecte")} ·{" "}
                {session.user.tier === "PREMIUM"
                  ? tierLabel("tier_premium")
                  : session.user.tier === "GOLD"
                  ? tierLabel("tier_gold")
                  : tierLabel("tier_free")}
              </span>
            )}
          </div>
        </div>
      </section>

      {/* OFFRES */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="font-display text-3xl font-black">{t(locale, "offres_titre")}</h2>
        <p className="mt-2 text-neutral-600">{t(locale, "offres_sous")}</p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            { k: "tier_free", p: "0 €" },
            { k: "tier_gold", p: "4,99 €/mois" },
            { k: "tier_premium", p: "14,99 €/mois" },
          ].map((o) => (
            <div key={o.k} className="rounded-xl border border-neutral-200 p-6">
              <h3 className="text-xl font-bold">{t(locale, o.k)}</h3>
              <p className="mt-2 text-3xl font-black text-brand-700">{o.p}</p>
              <Link
                href={path(locale, "/abonnement")}
                className="mt-6 inline-block rounded-lg bg-brand-700 px-5 py-2.5 font-semibold text-white hover:bg-brand-600"
              >
                {t(locale, "choisir")}
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* COMPÉTITIONS */}
      <section className="bg-neutral-50 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="font-display text-3xl font-black">{t(locale, "competitions")}</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {competitions.length === 0 && (
              <p className="text-neutral-500">{t(locale, "aucune_competition")}</p>
            )}
            {competitions.map((c) => {
              const locked = tierRank(viewerTier) < tierRank(c.accessTier)
              return (
                <Link
                  key={c.id}
                  href={path(locale, `/competitions/${c.slug}`)}
                  className="rounded-lg border bg-white p-5 hover:border-neutral-300"
                >
                  <div className="flex items-center justify-between gap-3">
                   <h3 className="font-semibold">{titles[c.id] ?? c.title}</h3>
                    {locked && (
                      <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700">
                        {c.accessTier === "PREMIUM"
                          ? t(locale, "tier_premium")
                          : t(locale, "tier_gold")}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm text-neutral-500">
                    {c.date
                      ? new Date(c.date).toLocaleDateString(locale)
                      : t(locale, "date_a_venir")}
                    {c.location ? ` · ${c.location}` : ""}
                  </p>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-neutral-200 py-10 text-center text-sm text-neutral-500">
        <Link href={path(locale, "/auth/connexion")} className="hover:text-neutral-800">
          {t(locale, "connexion")}
        </Link>
        {" · "}
        <Link href={path(locale, "/abonnement")} className="hover:text-neutral-800">
          {t(locale, "abonnement")}
        </Link>
        {" · "}
        <Link href={path(locale, "/admin")} className="hover:text-neutral-800">
          {t(locale, "administration")}
        </Link>
        {" · "}
        <Link href={path(locale, "/legal")} className="hover:text-neutral-800">
          Mentions légales
        </Link>

      </footer>
    </main>
  )
}