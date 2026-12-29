import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { getViewerTier, tierRank } from "@/lib/tier"
import { t, path, translatedTitles } from "@/lib/i18n"
import Link from "next/link"

const SPORTS = [
  { key: "basket", label: "Basket", icon: "🏀" },
  { key: "foot", label: "Football", icon: "⚽" },
  { key: "athletisme", label: "Athlétisme", icon: "🏃" },
  { key: "handball", label: "Handball", icon: "🤾" },
  { key: "natation", label: "Natation", icon: "🏊" },
  { key: "rugby", label: "Rugby", icon: "🏉" },
]

const STATS = [
  { value: "3", label: "Niveaux d'accès" },
  { value: "6+", label: "Sports couverts" },
  { value: "24/7", label: "Contenus en ligne" },
  { value: "4", label: "Langues" },
]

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
    <main className="min-h-screen bg-neutral-950 text-white">

      {/* HERO VIDÉO */}
      <section className="relative flex min-h-[88vh] items-center overflow-hidden">
        <video
          className="absolute inset-0 h-full w-full object-cover opacity-60"
          src="/hero-athlete.mp4"
          poster="/hero-poster.jpg"
          autoPlay
          muted
          loop
          playsInline
        />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/60 to-transparent" />

        <div className="relative mx-auto w-full max-w-6xl px-6 py-24">
          <p className="mb-5 inline-block rounded-full border border-orange-400/50 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-orange-300">
            Athlète en devenir · multisport
          </p>
          <h1 className="max-w-3xl font-display text-5xl font-black leading-[0.95] tracking-tight md:text-7xl">
            VIVEZ LE PARCOURS.
            <br />
            <span className="text-orange-400">REJOIGNEZ</span> LA COMMUNAUTÉ.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-neutral-300">
            Compétitions, coulisses, entraînements et soutien direct — quel que soit votre sport.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href={path(locale, "/abonnement")}
              className="rounded-full bg-orange-500 px-8 py-4 font-bold text-neutral-950 transition hover:bg-orange-400"
            >
              Devenir fan
            </Link>
            {!session?.user ? (
              <Link
                href={path(locale, "/auth/connexion")}
                className="rounded-full border border-white/30 px-8 py-4 font-semibold text-white backdrop-blur transition hover:bg-white/10"
              >
                {t(locale, "se_connecter")}
              </Link>
            ) : (
              <span className="rounded-full border border-white/20 px-8 py-4 font-semibold text-neutral-300">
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

      {/* BANDE STATS */}
      <section className="border-y border-white/10 bg-neutral-900">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-6 py-10 md:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="text-center">
              <p className="font-display text-3xl font-black text-orange-400">{s.value}</p>
              <p className="mt-1 text-xs uppercase tracking-wider text-neutral-400">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SPORTS */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="font-display text-3xl font-black md:text-4xl">TOUS LES SPORTS</h2>
        <p className="mt-3 max-w-2xl text-neutral-400">
          Une seule plateforme, toutes les disciplines. Suivez les athlètes, leur progression et leurs compétitions.
        </p>
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {SPORTS.map((s) => (
            <Link
              key={s.key}
              href={path(locale, `/competitions?sport=${s.key}`)}
              className="group rounded-2xl border border-white/10 bg-neutral-900 p-6 text-center transition hover:border-orange-400/60 hover:bg-neutral-800"
            >
              <span className="text-3xl">{s.icon}</span>
              <p className="mt-3 text-sm font-semibold group-hover:text-orange-300">{s.label}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* OFFRES */}
      <section className="border-t border-white/10 bg-neutral-900/50 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="font-display text-3xl font-black md:text-4xl">TROIS NIVEAUX</h2>
          <p className="mt-3 text-neutral-400">Choisissez le niveau d&apos;accès qui vous correspond.</p>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              { k: "tier_free", p: "0 €", featured: false },
              { k: "tier_gold", p: "4,99 €", featured: true },
              { k: "tier_premium", p: "14,99 €", featured: false },
            ].map((o) => (
              <div
                key={o.k}
                className={`rounded-3xl border p-8 ${
                  o.featured
                    ? "border-orange-400 bg-neutral-800 shadow-lg shadow-orange-500/10"
                    : "border-white/10 bg-neutral-900"
                }`}
              >
                {o.featured && (
                  <p className="mb-3 inline-block rounded-full bg-orange-500 px-3 py-1 text-xs font-bold text-neutral-950">
                    POPULAIRE
                  </p>
                )}
                <h3 className="text-xl font-bold">{t(locale, o.k)}</h3>
                <p className="mt-3 font-display text-4xl font-black text-orange-400">
                  {o.p}
                  {o.p !== "0 €" && <span className="text-base font-normal text-neutral-400"> /mois</span>}
                </p>
                <Link
                  href={path(locale, "/abonnement")}
                  className={`mt-8 block rounded-full px-6 py-3 text-center font-bold transition ${
                    o.featured
                      ? "bg-orange-500 text-neutral-950 hover:bg-orange-400"
                      : "border border-white/20 text-white hover:bg-white/10"
                  }`}
                >
                  {t(locale, "choisir")}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMPÉTITIONS */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="font-display text-3xl font-black md:text-4xl">
          {t(locale, "competitions")}
        </h2>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {competitions.length === 0 && (
            <p className="text-neutral-500">{t(locale, "aucune_competition")}</p>
          )}
          {competitions.map((c) => {
            const locked = tierRank(viewerTier) < tierRank(c.accessTier)
            return (
              <Link
                key={c.id}
                href={path(locale, `/competitions/${c.slug}`)}
                className="group rounded-2xl border border-white/10 bg-neutral-900 p-6 transition hover:border-orange-400/60"
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-semibold group-hover:text-orange-300">
                    {titles[c.id] ?? c.title}
                  </h3>
                  {locked && (
                    <span className="rounded-full bg-orange-500/20 px-3 py-1 text-xs font-semibold text-orange-300">
                      {c.accessTier === "PREMIUM"
                        ? t(locale, "tier_premium")
                        : t(locale, "tier_gold")}
                    </span>
                  )}
                </div>
                <p className="mt-2 text-sm text-neutral-400">
                  {c.date ? new Date(c.date).toLocaleDateString(locale) : t(locale, "date_a_venir")}
                  {c.location ? ` · ${c.location}` : ""}
                </p>
              </Link>
            )
          })}
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="border-t border-white/10 bg-orange-500 py-20 text-neutral-950">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="font-display text-4xl font-black md:text-5xl">
            PRÊT À SUIVRE L&apos;AVENTURE ?
          </h2>
          <p className="mt-4 text-lg text-neutral-900/80">
            Rejoignez la communauté et accédez aux contenus exclusifs.
          </p>
          <Link
            href={path(locale, "/auth/inscription")}
            className="mt-8 inline-block rounded-full bg-neutral-950 px-8 py-4 font-bold text-white transition hover:bg-neutral-800"
          >
            Créer mon compte
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 py-10 text-center text-sm text-neutral-500">
        <Link href={path(locale, "/auth/connexion")} className="hover:text-neutral-300">
          {t(locale, "connexion")}
        </Link>
        {" · "}
        <Link href={path(locale, "/abonnement")} className="hover:text-neutral-300">
          {t(locale, "abonnement")}
        </Link>
        {" · "}
        <Link href={path(locale, "/dons")} className="hover:text-neutral-300">
          Soutenir
        </Link>
        {" · "}
        <Link href={path(locale, "/legal")} className="hover:text-neutral-300">
          Mentions légales
        </Link>
      </footer>
    </main>
  )
}
