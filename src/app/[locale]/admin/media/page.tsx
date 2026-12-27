import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { redirect } from "next/navigation"
import { t, path } from "@/lib/i18n"
import { revalidatePath } from "next/cache"

export default async function AdminMediaPage({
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

  const media = await prisma.media.findMany({
    orderBy: { createdAt: "desc" },
    include: { competition: true },
  })
  const competitions = await prisma.competition.findMany({ orderBy: { date: "desc" } })

  async function createMedia(formData: FormData) {
    "use server"
    await prisma.media.create({
      data: {
        title: String(formData.get("title") ?? ""),
        url: String(formData.get("url") ?? ""),
        thumbnailUrl: String(formData.get("thumbnailUrl") ?? "") || null,
        type: String(formData.get("type")) === "PHOTO" ? "PHOTO" : "VIDEO",
        accessTier: String(formData.get("accessTier")) as "FREE" | "GOLD" | "PREMIUM",
        competitionId: String(formData.get("competitionId") ?? "") || null,
      },
    })
    revalidatePath(`/${locale}/admin/media`)
    redirect(`/${locale}/admin/media?done=ajoute`)
  }

  async function deleteMedia(formData: FormData) {
    "use server"
    await prisma.media.delete({ where: { id: String(formData.get("id")) } })
    revalidatePath(`/${locale}/admin/media`)
    redirect(`/${locale}/admin/media?done=supprime`)
  }

  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-3xl font-black">{t(locale, "medias_admin")}</h1>
        <a href={path(locale, "/admin")} className="text-sm text-neutral-500 hover:text-neutral-800">
          ← {t(locale, "dashboard")}
        </a>
      </div>

      {searchParams.done === "ajoute" && (
        <p className="mt-4 rounded-lg bg-green-50 px-4 py-3 text-sm font-medium text-green-700">
          Média ajouté.
        </p>
      )}
      {searchParams.done === "supprime" && (
        <p className="mt-4 rounded-lg bg-green-50 px-4 py-3 text-sm font-medium text-green-700">
          Média supprimé.
        </p>
      )}

      <form action={createMedia} className="mt-8 grid gap-4 rounded-xl border border-neutral-200 p-6 md:grid-cols-2">
        <label className="block">
          <span className="text-sm font-medium">Titre</span>
          <input name="title" required className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2" />
        </label>
        <label className="block">
          <span className="text-sm font-medium">URL du média</span>
          <input name="url" required placeholder="https://…" className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2" />
        </label>
        <label className="block">
          <span className="text-sm font-medium">Miniature (optionnel)</span>
          <input name="thumbnailUrl" className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2" />
        </label>
        <label className="block">
          <span className="text-sm font-medium">Type</span>
          <select name="type" className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2">
            <option value="VIDEO">Vidéo</option>
            <option value="PHOTO">Photo</option>
          </select>
        </label>
        <label className="block">
          <span className="text-sm font-medium">Accès</span>
          <select name="accessTier" className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2">
            <option value="FREE">FREE</option>
            <option value="GOLD">GOLD</option>
            <option value="PREMIUM">PREMIUM</option>
          </select>
        </label>
        <label className="block">
          <span className="text-sm font-medium">Compétition (optionnel)</span>
          <select name="competitionId" className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2">
            <option value="">— Aucune —</option>
            {competitions.map((c) => (
              <option key={c.id} value={c.id}>{c.title}</option>
            ))}
          </select>
        </label>
        <div className="md:col-span-2">
          <button className="rounded-lg bg-brand-700 px-5 py-2.5 font-semibold text-white hover:bg-brand-600">
            Ajouter le média
          </button>
        </div>
      </form>

      <div className="mt-10">
        <h2 className="text-lg font-bold">Contenus publiés ({media.length})</h2>
        {media.length === 0 ? (
          <p className="mt-3 text-neutral-500">Aucun média pour le moment.</p>
        ) : (
          <ul className="mt-4 divide-y divide-neutral-200 rounded-xl border border-neutral-200">
            {media.map((m) => (
              <li key={m.id} className="flex items-center justify-between gap-4 px-5 py-4">
                <div>
                  <p className="font-medium">{m.title || "(sans titre)"}</p>
                  <p className="text-sm text-neutral-500">
                    {m.type} · {m.accessTier}
                    {m.competition ? ` · ${m.competition.title}` : ""}
                  </p>
                </div>
                <form action={deleteMedia}>
                  <input type="hidden" name="id" value={m.id} />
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
