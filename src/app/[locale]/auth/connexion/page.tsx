import { auth } from "@/lib/auth"
import { t, path } from "@/lib/i18n"
import { signIn } from "@/lib/auth"
import { redirect } from "next/navigation"
import Link from "next/link"

export default async function ConnexionPage({
  params,
  searchParams,
}: {
  params: { locale: string }
  searchParams: { error?: string }
}) {

  const locale = params.locale
  const session = await auth()
  if (session?.user) redirect(path(locale, "/"))

  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-6">
      <h1 className="font-display text-3xl font-black">{t(locale, "connexion")}</h1>
          {searchParams.error && (
        <p className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          {searchParams.error === "identifiants"
            ? "Email ou mot de passe incorrect, ou adresse non confirmée."
            : "Connexion impossible."}
        </p>
      )}

      <form
               action={async (formData: FormData) => {
          "use server"
          try {
            await signIn("credentials", {
              email: formData.get("email"),
              password: formData.get("password"),
              redirectTo: path(locale, "/"),
            })
          } catch (error) {
            // Auth.js lève une erreur de redirection en cas de succès : la laisser passer
            if ((error as { digest?: string })?.digest?.startsWith("NEXT_REDIRECT")) throw error
            redirect(path(locale, "/auth/connexion?error=identifiants"))
          }
        }}

        className="mt-8 space-y-4"
      >
        <label className="block">
          <span className="text-sm font-medium">Email</span>
          <input
            name="email"
            type="email"
            required
            className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2"
          />
        </label>
        <label className="block">
          <span className="text-sm font-medium">Mot de passe</span>
          <input
            name="password"
            type="password"
            required
            className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2"
          />
        </label>
        <button className="w-full rounded-lg bg-brand-700 px-6 py-3 font-semibold text-white hover:bg-brand-600">
          {t(locale, "se_connecter")}
        </button>
      </form>

      <p className="mt-6 text-sm text-neutral-600">
        <Link href={path(locale, "/auth/inscription")} className="text-brand-700 underline">
          {t(locale, "inscription")}
        </Link>
      </p>
    </main>
  )
}