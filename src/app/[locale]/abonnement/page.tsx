import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { subscribe, manageSubscription } from "@/actions/payments"
import { t, path } from "@/lib/i18n"
import Link from "next/link"

export default async function AbonnementPage({
  params,
}: {
  params: { locale: string }
}) {
  const locale = params.locale
  const session = await auth()

  const tierLabel = (tier?: string) =>
    tier === "PREMIUM" ? t(locale, "tier_premium")
    : tier === "GOLD" ? t(locale, "tier_gold")
    : t(locale, "tier_free")

  return (
    <main className="mx-auto max-w-6xl px-6 py-20">
      <h1 className="font-display text-4xl font-black">{t(locale, "abonnement")}</h1>

      {!session?.user ? (
        <div className="mt-10 rounded-xl border border-neutral-200 p-8 text-center">
          <Link
            href={path(locale, "/auth/connexion")}
            className="inline-block rounded-lg bg-brand-700 px-6 py-3 font-semibold text-white hover:bg-brand-600"
          >
            {t(locale, "se_connecter")}
          </Link>
        </div>
      ) : (
        <div className="mt-10">
          <p className="rounded-lg bg-neutral-100 px-4 py-3 text-sm">
            {t(locale, "connecte")} : <strong>{tierLabel(session.user.tier)}</strong>
          </p>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {[
              { label: t(locale, "tier_gold"), priceId: "price_gold_monthly", prix: "4,99 €" },
              { label: t(locale, "tier_premium"), priceId: "price_premium_monthly", prix: "14,99 €" },
            ].map((o) => (
              <div key={o.priceId} className="rounded-xl border border-neutral-200 p-6">
                <h3 className="text-lg font-bold">{o.label}</h3>
                <p className="mt-1 text-2xl font-black text-brand-700">{o.prix}</p>
                <form
                  action={async () => {
                    "use server"
                    await subscribe(o.priceId)
                  }}
                  className="mt-5"
                >
                  <button className="rounded-lg bg-brand-700 px-5 py-2.5 font-semibold text-white hover:bg-brand-600">
                    {t(locale, "choisir")}
                  </button>
                </form>
              </div>
            ))}
          </div>

          <form
            action={async () => {
              "use server"
              await manageSubscription()
            }}
            className="mt-10"
          >
            <button className="rounded-lg border border-neutral-300 px-5 py-2.5 font-semibold text-neutral-700 hover:bg-neutral-100">
              {t(locale, "mon_abonnement")}
            </button>
          </form>
        </div>
      )}
    </main>
  )
}