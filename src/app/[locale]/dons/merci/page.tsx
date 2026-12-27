import { t, path } from "@/lib/i18n"
import Link from "next/link"

export default function MerciPage({ params }: { params: { locale: string } }) {
  const locale = params.locale
  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-6 text-center">
      <h1 className="font-display text-3xl font-black">
        {locale === "it" ? "Grazie!" : locale === "es" ? "¡Gracias!" : locale === "en" ? "Thank you!" : "Merci !"}
      </h1>
      <Link
        href={path(locale, "/")}
        className="mx-auto mt-6 rounded-lg bg-brand-700 px-5 py-2.5 font-semibold text-white hover:bg-brand-600"
      >
        {t(locale, "retour_accueil")}
      </Link>
    </main>
  )
}
