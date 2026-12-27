import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { redirect } from "next/navigation"
import { path } from "@/lib/i18n"
import { saveCoachProfile } from "@/actions/profiles"
import AthleteWebPresence from "@/components/athlete-web-presence"

const COACH_ROLES = ["SUPER_ADMIN", "EDITOR", "MODERATOR", "COACH"]

export default async function CoachPage({
  params,
  searchParams,
}: {
  params: { locale: string }
  searchParams: { q?: string; sport?: string; club?: string; saved?: string }
}) {
  const locale = params.locale
  const session = await auth()
  const user = session?.user
  if (!user) redirect(path(locale, "/auth/connexion"))

  if (!COACH_ROLES.includes(user.role)) {
    return (
      <main className="mx-auto max-w-3xl px-6 py-20 text-center">
        <h1 className="font-display text-3xl font-black">Espace coach</h1>
        <p className="mt-3 text-neutral-600">
          Cet espace est réservé aux coachs et recruteurs.
        </p>
      </main>
    )
  }

  const q = searchParams.q?.trim() ?? ""
  const sport = searchParams.sport?.trim() ?? ""
  const club = searchParams.club?.trim() ?? ""

  const athletes = await prisma.athleteProfile.findMany({
    where: {
      published: true,
      ...(sport ? { sport: { contains: sport, mode: "insensitive" } } : {}),
      ...(club ? { club: { contains: club, mode: "insensitive" } } : {}),
      ...(q ? { user: { name: { contains: q, mode: "insensitive" } } } : {}),
    },
    include: { user: { select: { name: true, email: true } } },
    orderBy: { updatedAt: "desc" },
    take: 50,
  })

  const own = await prisma.coachProfile.findUnique({
    where: { userId: user.id },
  })

  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <h1 className="font-display text-3xl font-black">Espace coach</h1>

      {searchParams.saved && (
        <p className="mt-4 rounded-lg bg-green-50 px-4 py-3 text-sm font-medium text-green-700">
          Enregistré.
        </p>
      )}

      <details className="mt-6 rounded-xl border border-neutral-200 p-5">
        <summary className="cursor-pointer font-semibold">Ma fiche coach</summary>
        <form action={saveCoachProfile} className="mt-4 grid gap-4 md:grid-cols-2">
          <input type="hidden" name="locale" value={locale} />

          <div className="md:col-span-2">
            <span className="text-sm font-medium">Photo (URL)</span>
            <input
              name="photoUrl"
              type="url"
              placeholder="https://…"
              defaultValue={own?.photoUrl ?? ""}
              className="mt-2 w-full rounded-lg border border-neutral-300 px-3 py-2"
            />
            {own?.photoUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={own.photoUrl}
                alt="Photo du coach"
                className="mt-2 h-24 w-24 rounded-full object-cover"
              />
            )}
          </div>

          <label className="block">
            <span className="text-sm font-medium">Organisation</span>
            <input
              name="organization"
              defaultValue={own?.organization ?? ""}
              className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2"
            />
          </label>
          <label className="block">
            <span className="text-sm font-medium">Sport</span>
            <input
              name="sport"
              defaultValue={own?.sport ?? ""}
              className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2"
            />
          </label>
          <label className="block">
            <span className="text-sm font-medium">Rôle</span>
            <input
              name="role"
              defaultValue={own?.role ?? ""}
              className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2"
            />
          </label>
          <label className="block">
            <span className="text-sm font-medium">Ville</span>
            <input
              name="city"
              defaultValue={own?.city ?? ""}
              className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2"
            />
          </label>
          <label className="block md:col-span-2">
            <span className="text-sm font-medium">Présentation</span>
            <textarea
              name="bio"
              rows={3}
              defaultValue={own?.bio ?? ""}
              className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2"
            />
          </label>
          <div className="md:col-span-2">
            <button className="rounded-lg bg-brand-700 px-5 py-2.5 font-semibold text-white hover:bg-brand-600">
              Enregistrer
            </button>
          </div>
        </form>
      </details>

      <form method="get" className="mt-8 grid gap-3 md:grid-cols-4">
        <input
          name="q"
          defaultValue={q}
          placeholder="Nom du joueur"
          className="rounded-lg border border-neutral-300 px-3 py-2"
        />
        <input
          name="sport"
          defaultValue={sport}
          placeholder="Sport"
          className="rounded-lg border border-neutral-300 px-3 py-2"
        />
        <input
          name="club"
          defaultValue={club}
          placeholder="Club"
          className="rounded-lg border border-neutral-300 px-3 py-2"
        />
        <button className="rounded-lg bg-brand-700 px-5 py-2 font-semibold text-white hover:bg-brand-600">
          Rechercher
        </button>
      </form>

      <h2 className="mt-10 text-lg font-bold">Joueurs ({athletes.length})</h2>
      {athletes.length === 0 ? (
        <p className="mt-3 text-neutral-500">Aucun joueur ne correspond à cette recherche.</p>
      ) : (
        <ul className="mt-4 space-y-4">
          {athletes.map((a) => (
            <li key={a.id} className="rounded-xl border border-neutral-200 p-5">
              <div className="flex gap-4">
                {a.photoUrl && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={a.photoUrl}
                    alt={a.user.name ?? ""}
                    className="h-20 w-20 shrink-0 rounded-full object-cover"
                  />
                )}
                <div className="min-w-0 flex-1">
                  <p className="font-semibold">
                    {a.user.name || a.user.email}
                    {a.category && (
                      <span className="ms-2 text-sm font-normal text-neutral-500">
                        {a.category}
                      </span>
                    )}
                  </p>
                  <p className="text-sm text-neutral-500">
                    {[a.sport, a.club, a.position, a.city].filter(Boolean).join(" · ")}
                  </p>

                  {a.presentation && <p className="mt-3 text-sm">{a.presentation}</p>}
                  {a.goals && (
                    <p className="mt-2 text-sm text-neutral-600">
                      <strong>Objectifs :</strong> {a.goals}
                    </p>
                  )}

                  <div className="mt-3 flex flex-wrap gap-3 text-sm">
                    {(
                      [
                        ["Instagram", a.instagram],
                        ["TikTok", a.tiktok],
                        ["YouTube", a.youtube],
                        ["Site", a.website],
                        ["Fédération", a.federationUrl],
                        ["Highlights", a.highlightUrl],
                      ] as const
                    )
                      .filter(([, url]) => url)
                      .map(([label, url]) => (
                        <a
                          key={label}
                          href={url as string}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-brand-700 underline"
                        >
                          {label}
                        </a>
                      ))}
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}

      <AthleteWebPresence initialFullName={q} sport={sport} />
    </main>
  )
}
