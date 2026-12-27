import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { redirect } from "next/navigation"
import { t, path } from "@/lib/i18n"
import { setUserTier, toggleBan, setUserRole } from "@/actions/fans"
import Link from "next/link"

const TIERS = ["FREE", "GOLD", "PREMIUM"] as const
// en haut de src/app/[locale]/admin/fans/page.tsx, PAS dans une fonction
const ROLES = ["FAN", "COACH", "MODERATOR", "EDITOR", "SUPER_ADMIN"] as const


export default async function AdminFansPage({
  params,
  searchParams,
}: {
  params: { locale: string }
  searchParams: { q?: string }
}) {
  const locale = params.locale
  const session = await auth()
  const admin = session?.user
  if (!admin || !["SUPER_ADMIN", "EDITOR", "MODERATOR"].includes(admin.role)) {
    redirect(path(locale, "/auth/connexion"))
  }

  const q = (searchParams.q ?? "").trim()
  const users = await prisma.user.findMany({
    where: q
      ? {
          OR: [
            { email: { contains: q, mode: "insensitive" } },
            { name: { contains: q, mode: "insensitive" } },
          ],
        }
      : undefined,
    orderBy: { createdAt: "desc" },
    take: 50,
    select: {
      id: true,
      email: true,
      name: true,
      tier: true,
      role: true,
      banned: true,
      createdAt: true,
      _count: { select: { donations: true, comments: true } },
    },
  })

  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-3xl font-black">Fans ({users.length})</h1>
        <Link href={path(locale, "/admin")} className="text-sm text-neutral-500 hover:text-neutral-800">
          ← {t(locale, "dashboard")}
        </Link>
      </div>

      {/* Recherche */}
      <form method="get" className="mt-6 flex gap-3">
        <input
          name="q"
          defaultValue={q}
          placeholder="Rechercher par email ou nom"
          className="w-full max-w-sm rounded-lg border border-neutral-300 px-3 py-2"
        />
        <button className="rounded-lg bg-brand-700 px-5 py-2 font-semibold text-white hover:bg-brand-600">
          Rechercher
        </button>
      </form>

      {users.length === 0 ? (
        <p className="mt-8 text-neutral-500">Aucun fan trouvé.</p>
      ) : (
        <ul className="mt-8 space-y-4">
          {users.map((u) => (
            <li key={u.id} className="rounded-xl border border-neutral-200 p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-medium">
                    {u.name || "—"}{" "}
                    {u.banned && (
                      <span className="ms-2 rounded-full bg-red-100 px-2 py-0.5 text-xs font-medium text-red-700">
                        banni
                      </span>
                    )}
                  </p>
                  <p className="text-sm text-neutral-500">
                    {u.email} · {u.tier} · {u.role} · {u._count.donations} don(s) ·{" "}
                    {u._count.comments} commentaire(s)
                  </p>
                  <p className="text-xs text-neutral-400">
                    Inscrit le {new Date(u.createdAt).toLocaleDateString(locale)}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {/* Changement de tier */}
                  <form action={setUserTier} className="flex items-center gap-2">
                    <input type="hidden" name="locale" value={locale} />
                    <input type="hidden" name="userId" value={u.id} />
                    <select
                      name="tier"
                      defaultValue={u.tier}
                      className="rounded-lg border border-neutral-300 px-2 py-1.5 text-sm"
                    >
                      {TIERS.map((tier) => (
                        <option key={tier} value={tier}>
                          {tier}
                        </option>
                      ))}
                    </select>
                    <button className="rounded-lg bg-brand-700 px-3 py-1.5 text-sm font-medium text-white hover:bg-brand-600">
                      Appliquer
                    </button>
                  </form>

                  {/* Bannissement */}
                  <form action={toggleBan} className="flex items-center gap-2">
                    <input type="hidden" name="locale" value={locale} />
                    <input type="hidden" name="userId" value={u.id} />
                    <input type="hidden" name="banned" value={String(u.banned)} />
                    {!u.banned && (
                      <input
                        name="banReason"
                        placeholder="Motif"
                        className="w-28 rounded-lg border border-neutral-300 px-2 py-1.5 text-sm"
                      />
                    )}
                    <button
                      className={`rounded-lg border px-3 py-1.5 text-sm font-medium ${
                        u.banned
                          ? "border-green-300 text-green-700 hover:bg-green-50"
                          : "border-red-300 text-red-600 hover:bg-red-50"
                      }`}
                    >
                      {u.banned ? "Réhabiliter" : "Bannir"}
                    </button>
                  </form>

                  {/* Rôle (super-admin uniquement) */}
                  {admin.role === "SUPER_ADMIN" && (
                    <form action={setUserRole} className="flex items-center gap-2">
                      <input type="hidden" name="locale" value={locale} />
                      <input type="hidden" name="userId" value={u.id} />
                      <select
                        name="role"
                        defaultValue={u.role}
                        className="rounded-lg border border-neutral-300 px-2 py-1.5 text-sm"
                      >
                        {ROLES.map((r) => (
                          <option key={r} value={r}>
                            {r}
                          </option>
                        ))}
                      </select>
                      <button className="rounded-lg border border-neutral-300 px-3 py-1.5 text-sm font-medium text-neutral-700 hover:bg-neutral-100">
                        Rôle
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}
