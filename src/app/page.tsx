import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { getViewerTier, tierRank } from "@/lib/tier"
import Link from "next/link"

export default async function HomePage() {
  const session = await auth()
  const competitions = await prisma.competition.findMany({
    orderBy: { date: "desc" },
    take: 6,
  })
  const viewerTier = await getViewerTier()

  return (
    <main className="min-h-screen">
      {/* HERO */}
      <section className="relative bg-brand-700 text-white">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-white/70">
            Athlète en devenir
          </p>
          <h1 className="font-display text-5xl font-black leading-tight md:text-6xl">
            Vivez le parcours.<br />Rejoignez la communauté.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-white/80">
            Contenus exclusifs, compétitions, coulisses et soutien direct.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="/abonnement"
              className="rounded-lg bg-white px-6 py-3 font-semibold text-brand-700 hover:bg-white/90"
            >
              Devenir fan
            </a>
            {!session?.user ? (
              <a
                href="/auth/connexion"
                className="rounded-lg border border-white/40 px-6 py-3 font-semibold text-white hover:bg-white/10"
              >
                Se connecter
              </a>
            ) : (
              <span className="px-6 py-3 font-semibold text-white/80">
                Connecté ·{" "}
                {(() => {
                  const m = { FREE: "Classique", GOLD: "Gold", PREMIUM: "Premium" }
                  return m[session.user.tier as keyof typeof m] ?? "Classique"
                })()}
              </span>
            )}
          </div>
        </div>
      </section>

      {/* OFFRES */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="font-display text-3xl font-black">Trois niveaux, un seul objectif</h2>
        <p className="mt-2 text-neutral-600">Choisissez le niveau d'accès qui vous correspond.</p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            { t: "Classique", p: "0 €", d: "Contenus publics, actualités, commentaires, don libre." },
            { t: "Gold", p: "4,99 €/mois", d: "Contenus backstage, badge Gold, accès prioritaire aux annonces." },
            { t: "Premium", p: "14,99 €/mois", d: "Replay des compétitions, live Q&A, coulisses et analyses." },
          ].map((o) => (
            <div key={o.t} className="rounded-xl border border-neutral-200 p-6">
              <h3 className="text-xl font-bold">{o.t}</h3>
              <p className="mt-2 text-3xl font-black text-brand-700">{o.p}</p>
              <p className="mt-3 text-neutral-600">{o.d}</p>
              <a
                href="/abonnement"
                className="mt-6 inline-block rounded-lg bg-brand-700 px-5 py-2.5 font-semibold text-white hover:bg-brand-600"
              >
                Choisir
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* COMPÉTITIONS */}
      <section className="bg-neutral-50 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="font-display text-3xl font-black">Prochaines compétitions</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {competitions.length === 0 && (
              <p className="text-neutral-500">
                Aucune compétition pour le moment. Ajoutez-en via le back-office.
              </p>
            )}
            {competitions.map((c) => {
              const locked = tierRank(viewerTier) < tierRank(c.accessTier)
              return (
                <Link
                  key={c.id}
                  href={`/competitions/${c.slug}`}
                  className="rounded-lg border bg-white p-5 hover:border-neutral-300"
                >
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-semibold">{c.title}</h3>
                    {locked && (
                      <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700">
                        {c.accessTier === "PREMIUM" ? "Premium" : "Gold"}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm text-neutral-500">
                    {c.date ? new Date(c.date).toLocaleDateString("fr-FR") : "Date à venir"}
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
        <Link href="/auth/connexion" className="hover:text-neutral-800">Connexion</Link>
        {" · "}
        <Link href="/abonnement" className="hover:text-neutral-800">Abonnement</Link>
        {" · "}
        <Link href="/admin" className="hover:text-neutral-800">Administration</Link>
      </footer>
    </main>
  )
}
