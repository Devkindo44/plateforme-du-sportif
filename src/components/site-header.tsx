import { auth, signOut } from "@/lib/auth"
import Link from "next/link"
import { t, path } from "@/lib/i18n"
import LanguageSwitcher from "@/components/language-switcher"

export default async function SiteHeader({ locale }: { locale: string }) {
  const session = await auth()
  const user = session?.user

  const tierLabel =
    user?.tier === "PREMIUM" ? t(locale, "tier_premium")
    : user?.tier === "GOLD" ? t(locale, "tier_gold")
    : t(locale, "tier_free")

  return (
    <header className="border-b border-neutral-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
        <Link href={path(locale, "/")} className="font-display text-lg font-black">
          {t(locale, "site")}
        </Link>

        <nav className="flex items-center gap-4 text-sm">
          <Link href={path(locale, "/abonnement")} className="text-neutral-600 hover:text-neutral-900">
            {t(locale, "abonnement")}
          </Link>

          {["SUPER_ADMIN", "EDITOR", "MODERATOR"].includes(user?.role ?? "") && (
            <Link href={path(locale, "/admin")} className="text-neutral-600 hover:text-neutral-900">
              {t(locale, "administration")}
            </Link>
          )}

          {user ? (
            <>
              <span className="hidden rounded-full bg-brand-50 px-3 py-1 font-medium text-brand-700 sm:inline">
                {tierLabel}
              </span>
              <span className="hidden text-neutral-700 lg:inline">{user.email}</span>
              <form
                action={async () => {
                  "use server"
                  await signOut({ redirectTo: path(locale, "/") })
                }}
              >
                <button className="rounded-lg border border-neutral-300 px-3 py-1.5 font-medium text-neutral-700 hover:bg-neutral-100">
                  {t(locale, "deconnexion")}
                </button>
              </form>
            </>
          ) : (
            <Link
              href={path(locale, "/auth/connexion")}
              className="rounded-lg bg-brand-700 px-4 py-1.5 font-medium text-white hover:bg-brand-600"
            >
              {t(locale, "connexion")}
            </Link>
          )}

          {user && (
  <Link href={path(locale, "/mon-profil")} className="text-neutral-600 hover:text-neutral-900">
    Profil
  </Link>
)}
{user && ["SUPER_ADMIN", "EDITOR", "MODERATOR", "COACH"].includes(user.role) && (
  <Link href={path(locale, "/coach")} className="text-neutral-600 hover:text-neutral-900">
    Coach
  </Link>
)}


          <LanguageSwitcher current={locale} />
        </nav>
      </div>
    </header>
  )
}