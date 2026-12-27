import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { t, path } from "@/lib/i18n"
import Link from "next/link"

export default async function SuccessPage({
  params,
}: {
  params: { locale: string }
}) {
  const locale = params.locale
  const session = await auth()

  let tier: string | null = null
  if (session?.user?.id) {
    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: { tier: true },
    })
    tier = user?.tier ?? null
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-6 text-center">
      <h1 className="font-display text-3xl font-black">
        {locale === "it" ? "Grazie!" : locale === "es" ? "¡Gracias!" : locale === "en" ? "Thank you!" : "Merci !"}
      </h1>
      <div className="mt-6 flex justify-center gap-3">
        <Link
          href={path(locale, "/")}
          className="rounded-lg bg-brand-700 px-5 py-2.5 font-semibold text-white hover:bg-brand-600"
        >
          {t(locale, "retour_accueil")}
        </Link>
        <Link
          href={path(locale, "/abonnement")}
          className="rounded-lg border border-neutral-300 px-5 py-2.5 font-semibold text-neutral-700 hover:bg-neutral-100"
        >
          {t(locale, "mon_abonnement")}
        </Link>
      </div>
    </main>
  )
}