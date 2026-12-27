import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { redirect } from "next/navigation"
import { t, path } from "@/lib/i18n"
import { revalidatePath } from "next/cache"

export default async function AdminCompetitionsPage({
  params,
  searchParams,
}: {
  params: { locale: string }
  searchParams: { done?: string }
}) {
  const locale = params.locale
  const session = await auth()
  const user = session?.user
  if (!user || !["SUPER_ADMIN", "EDITOR", "MODERATOR"].includes(user.role)) {
    redirect(path(locale, "/auth/connexion"))
  }

  const competitions = await prisma.competition.findMany({
    orderBy: { date: "desc" },
    include: { media: true },
  })

  async function createCompetition(formData: FormData) {
    "use server"
    const title = String(formData.get("title") ?? "")
    const slug =
      String(formData.get("slug") ?? "") ||
      title
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "")
    const date = String(formData.get("date") ?? "")

    await prisma.competition.create({
      data: {
        title,
        slug,
        date: date ? new Date(date) : null,
        location: String(formData.get("location") ?? "") || null,
        result: String(formData.get("result") ?? "") || null,
        externalUrl: String(formData.get("externalUrl") ?? "") || null,
        accessTier: String(formData.get("accessTier")) as "FREE" | "GOLD" | "PREMIUM",
      },
    })
    revalidatePath(`/${locale}/admin/competitions`)
    revalidatePath(`/${locale}`)
    redirect(`/${locale}/admin/competitions?done=ajoute`)
  }

  async function deleteCompetition(formData: FormData) {
    "use server"
    await prisma.competition.delete({ where: { id: String(formData.get("id")) } })
    revalidatePath(`/${locale}/admin/competitions`)
    revalidatePath(`/${locale}`)
    redirect(`/${locale}/admin/competitions?done=supprime`)
  }

  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-3xl font-black">{t(locale, "competitions_admin")}</h1>
        <a href={path(locale, "/admin")} className="text-sm text-neutral-500 hover:text-neutral-800">
          ← {t(locale, "dashboard")}
        </a>
      </div>

      {searchParams.done === "ajoute" && (
        <p className="mt-4 rounded-lg bg-green-50 px-4 py-3 text-sm font-medium text-green-700">
          Compétition ajoutée.
        </p>
      )}
      {searchParams.done === "supprime" && (
        <p className="mt-4 rounded-lg bg-green-50 px-4 py-3 text-sm font-medium text-green-700">
          Compétition supprimée.
        </p>
      )}

      <form action={createCompetition} className="mt-8 grid gap-4 rounded-xl border border-neutral-200 p-6 md:grid-cols-2">
        <label className="block">
          <span className="text-sm font-medium">Titre</span>
          <input name="title" required className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2" />
        </label>
        <label className="block">
          <span className="text-sm font-medium">Date</span>
          <input name="date" type="date" className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2" />
        </label>
        <label className="block">
          <span className="text-sm font-medium">Lieu</span>
          <input name="location" className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2" />
        </label>
        <label className="block">
          <span className="text-sm font-medium">Résultat</span>
          <input name="result" className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2" />
        </label>
        <label className="block">
          <span className="text-sm font-medium">Lien externe (replay, streaming)</span>
          <input name="externalUrl" placeholder="https://…" className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2" />
        </label>
        <label className="block">
          <span className="text-sm font-medium">Accès</span>
          <select name="accessTier" className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2">
            <option value="FREE">FREE</option>
            <option value="GOLD">GOLD</option>
            <option value="PREMIUM">PREMIUM</option>
          </select>
        </label>
        <div className="md:col-span-2">
          <button className="rounded-lg bg-brand-700 px-5 py-2.5 font-semibold text-white hover:bg-brand-600">
            Ajouter la compétition
          </button>
        </div>
      </form>

      <div className="mt-10">
        <h2 className="text-lg font-bold">Compétitions ({competitions.length})</h2>
        {competitions.length === 0 ? (
          <p className="mt-3 text-neutral-500">Aucune compétition enregistrée.</p>
        ) : (
          <ul className="mt-4 divide-y divide-neutral-200 rounded-xl border border-neutral-200">
            {competitions.map((c) => (
              <li key={c.id} className="flex items-center justify-between gap-4 px-5 py-4">
                <div>
                  <p className="font-medium">{c.title}</p>
                  <p className="text-sm text-neutral-500">
                    {c.date ? new Date(c.date).toLocaleDateString(locale) : t(locale, "date_a_venir")}
                    {c.location ? ` · ${c.location}` : ""} · {c.accessTier} · {c.media.length} média(s)
                  </p>
                </div>
                <form action={deleteCompetition}>
                  <input type="hidden" name="id" value={c.id} />
                  <button className="rounded-lg border border-red-300 px-3 py-1.5 text-sm font-medium text-red-600 hover:bg-red-50">
                    Supprimer
                  </button>
                </form>
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  )
}
