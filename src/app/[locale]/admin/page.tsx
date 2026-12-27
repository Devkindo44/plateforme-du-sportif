import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { redirect } from "next/navigation"
import { t, path } from "@/lib/i18n"
import Link from "next/link"

export default async function AdminPage({
  params,
}: {
  params: { locale: string }
}) {
  const locale = params.locale
  const session = await auth()
  const user = session?.user

  if (!user || !["SUPER_ADMIN", "EDITOR", "MODERATOR"].includes(user.role)) {
    redirect(path(locale, "/auth/connexion"))
  }

  const [fanCount, goldCount, premiumCount, revenueDonations, pendingComments] =
    await Promise.all([
      prisma.user.count(),
      prisma.user.count({ where: { tier: "GOLD" } }),
      prisma.user.count({ where: { tier: "PREMIUM" } }),
      prisma.donation.aggregate({ where: { status: "SUCCEEDED" }, _sum: { amount: true } }),
      prisma.comment.count({ where: { status: "PENDING" } }),
    ])

  const kpis = [
    { label: "Fans", value: String(fanCount) },
    { label: t(locale, "tier_gold"), value: String(goldCount) },
    { label: t(locale, "tier_premium"), value: String(premiumCount) },
    { label: "Dons (€)", value: ((revenueDonations._sum.amount ?? 0) / 100).toFixed(2) },
    { label: t(locale, "commentaires"), value: String(pendingComments) },
  ]

  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-3xl font-black">{t(locale, "dashboard")}</h1>
        <Link href={path(locale, "/")} className="text-sm text-neutral-500 hover:text-neutral-800">
          ← {t(locale, "retour_accueil")}
        </Link>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {kpis.map((k) => (
          <div key={k.label} className="rounded-xl border border-neutral-200 p-5">
            <p className="text-xs uppercase tracking-wide text-neutral-500">{k.label}</p>
            <p className="mt-2 text-2xl font-black text-brand-700">{k.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href={path(locale, "/admin/media")}
          className="rounded-lg bg-brand-700 px-5 py-2.5 font-semibold text-white hover:bg-brand-600"
        >
          {t(locale, "medias_admin")}
        </Link>
        <Link
          href={path(locale, "/admin/competitions")}
          className="rounded-lg border border-neutral-300 px-5 py-2.5 font-semibold text-neutral-700 hover:bg-neutral-100"
        >
          {t(locale, "competitions_admin")}
        </Link>
        <Link
          href={path(locale, "/admin/commentaires")}
          className="rounded-lg border border-neutral-300 px-5 py-2.5 font-semibold text-neutral-700 hover:bg-neutral-100"
        >
          {t(locale, "moderation")}
        </Link>
                <Link
          href={path(locale, "/admin/fans")}
          className="rounded-lg border border-neutral-300 px-5 py-2.5 font-semibold text-neutral-700 hover:bg-neutral-100"
        >
          Fans
        </Link>

      </div>
    </main>
  )
}