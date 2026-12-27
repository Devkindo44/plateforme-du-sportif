import { getWallOfSupport } from "@/actions/donations"
import { prisma } from "@/lib/prisma"
import { t, path } from "@/lib/i18n"
import Link from "next/link"

const SUGGESTED = [500, 1000, 2500, 5000] // en centimes : 5 €, 10 €, 25 €, 50 €

export default async function DonsPage({
  params,
}: {
  params: { locale: string }
}) {
  const locale = params.locale
  const wall = await getWallOfSupport()
  const goals = await prisma.fundingGoal.findMany({
    where: { active: true },
    orderBy: { createdAt: "desc" },
  })

  return (
    <main className="mx-auto max-w-4xl px-6 py-20">
      <h1 className="font-display text-4xl font-black">
        {locale === "it" ? "Sostieni" : locale === "es" ? "Apoya" : locale === "en" ? "Support" : "Soutenir"}
      </h1>
      <p className="mt-2 text-neutral-600">
        {locale === "it"
          ? "Ogni contributo aiuta a finanziare la preparazione e le competizioni."
          : locale === "es"
          ? "Cada contribución ayuda a financiar la preparación y las competiciones."
          : locale === "en"
          ? "Every contribution helps fund training and competitions."
          : "Chaque contribution aide à financer la préparation et les compétitions."}
      </p>

      {/* Montants suggérés */}
      <div className="mt-10">
        <p className="text-sm font-medium">Montants suggérés</p>
        <div className="mt-3 flex flex-wrap gap-3">
          {SUGGESTED.map((c) => (
            <Link
              key={c}
              href={path(locale, `/dons/paiement?amount=${c}`)}
              className="rounded-lg border border-neutral-300 px-5 py-2.5 font-semibold text-neutral-800 hover:bg-neutral-100"
            >
              {(c / 100).toFixed(0)} €
            </Link>
          ))}
          <Link
            href={path(locale, "/dons/paiement")}
            className="rounded-lg bg-brand-700 px-5 py-2.5 font-semibold text-white hover:bg-brand-600"
          >
            Montant libre
          </Link>
        </div>
      </div>

      {/* Objectifs de financement */}
      {goals.length > 0 && (
        <section className="mt-14">
          <h2 className="text-xl font-bold">Objectifs de financement</h2>
          <ul className="mt-6 space-y-6">
            {goals.map((g) => {
              const pct = Math.min(100, Math.round((g.raisedAmount / g.targetAmount) * 100))
              return (
                <li key={g.id} className="rounded-xl border border-neutral-200 p-5">
                  <div className="flex items-baseline justify-between gap-4">
                    <p className="font-semibold">{g.title}</p>
                    <p className="text-sm text-neutral-600">
                      {(g.raisedAmount / 100).toFixed(0)} € / {(g.targetAmount / 100).toFixed(0)} €
                    </p>
                  </div>
                  <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-neutral-200">
                    <div className="h-full rounded-full bg-brand-700" style={{ width: `${pct}%` }} />
                  </div>
                </li>
              )
            })}
          </ul>
        </section>
      )}

      {/* Mur des soutiens */}
      <section className="mt-14">
        <h2 className="text-xl font-bold">Wall of Supporters ({wall.length})</h2>
        {wall.length === 0 ? (
          <p className="mt-3 text-neutral-500">Aucun don pour le moment. Soyez le premier.</p>
        ) : (
          <ul className="mt-6 space-y-3">
            {wall.map((w) => (
              <li key={w.id} className="rounded-lg border border-neutral-200 p-4">
                <p className="text-sm text-neutral-700">
                  <strong>{w.name}</strong> — {(w.amount / 100).toFixed(2)} {w.currency.toUpperCase()}
                </p>
                {w.message && <p className="mt-2 whitespace-pre-wrap">{w.message}</p>}
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  )
}
