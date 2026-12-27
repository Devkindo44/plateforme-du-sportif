import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { redirect } from "next/navigation"
import { path } from "@/lib/i18n"
import { saveAthleteProfile } from "@/actions/profiles"
import PhotoUpload from "@/components/photo-upload"

export default async function MonProfilPage({
  params,
  searchParams,
}: {
  params: { locale: string }
  searchParams: { saved?: string }
}) {
  const locale = params.locale
  const session = await auth()
  if (!session?.user?.id) redirect(path(locale, "/auth/connexion"))

  const profile = await prisma.athleteProfile.findUnique({
    where: { userId: session.user.id },
  })

  function Field({ label, name, value, type = "text" }: {
    label: string
    name: string
    value?: string | null
    type?: string
  }) {
    return (
      <label className="block">
        <span className="text-sm font-medium">{label}</span>
        <input
          name={name}
          type={type}
          defaultValue={value ?? ""}
          className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2"
        />
      </label>
    )
  }

  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="font-display text-3xl font-black">Mon profil</h1>

      {searchParams.saved && (
        <p className="mt-4 rounded-lg bg-green-50 px-4 py-3 text-sm font-medium text-green-700">
          Profil enregistré.
        </p>
      )}

      <form action={saveAthleteProfile} className="mt-8 grid gap-4 md:grid-cols-2">
        <input type="hidden" name="locale" value={locale} />

        <div className="md:col-span-2">
          <span className="text-sm font-medium">Photo</span>
          {profile?.photoUrl && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={profile.photoUrl}
              alt="Photo de profil"
              className="mt-2 h-32 w-32 rounded-full object-cover"
            />
          )}
          {/* <input
            name="photoUrl"
            type="url"
            placeholder="https://… ou /uploads/…"
            defaultValue={profile?.photoUrl ?? ""}
            className="mt-2 w-full rounded-lg border border-neutral-300 px-3 py-2"
          /> */}
          <PhotoUpload />
        </div>

        <Field label="Sport" name="sport" value={profile?.sport} />
        <Field label="Club" name="club" value={profile?.club} />
        <Field label="Poste" name="position" value={profile?.position} />
        <Field label="Catégorie (U15, senior…)" name="category" value={profile?.category} />
        <Field label="Ville" name="city" value={profile?.city} />
        <Field label="Pays" name="country" value={profile?.country} />

        <label className="block md:col-span-2">
          <span className="text-sm font-medium">Présentation</span>
          <textarea
            name="presentation"
            rows={4}
            defaultValue={profile?.presentation ?? ""}
            className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2"
          />
        </label>
        <label className="block md:col-span-2">
          <span className="text-sm font-medium">Objectifs</span>
          <textarea
            name="goals"
            rows={3}
            defaultValue={profile?.goals ?? ""}
            className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2"
          />
        </label>
        <label className="block md:col-span-2">
          <span className="text-sm font-medium">Attentes de la plateforme</span>
          <textarea
            name="expectations"
            rows={3}
            defaultValue={profile?.expectations ?? ""}
            className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2"
          />
        </label>

        <Field label="Instagram" name="instagram" value={profile?.instagram} />
        <Field label="TikTok" name="tiktok" value={profile?.tiktok} />
        <Field label="YouTube" name="youtube" value={profile?.youtube} />
        <Field label="Site web" name="website" value={profile?.website} />
        <Field label="Fiche fédérale (URL)" name="federationUrl" value={profile?.federationUrl} />
        <Field label="Highlights (URL)" name="highlightUrl" value={profile?.highlightUrl} />

        <label className="flex items-center gap-2 text-sm md:col-span-2">
          <input type="checkbox" name="published" defaultChecked={profile?.published} />
          Visible par les coachs
        </label>

        <div className="md:col-span-2">
          <button className="rounded-lg bg-brand-700 px-5 py-2.5 font-semibold text-white hover:bg-brand-600">
            Enregistrer
          </button>
        </div>
      </form>
    </main>
  )
}
