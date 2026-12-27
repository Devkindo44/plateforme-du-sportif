import { prisma } from "@/lib/prisma"
import bcrypt from "bcryptjs"
import { redirect } from "next/navigation"
import { t, path } from "@/lib/i18n"
import Link from "next/link"
import { headers } from "next/headers"
import { checkRateLimit, clientIp } from "@/lib/rate-limit"

export default function InscriptionPage({
  params,
}: {
  params: { locale: string }
}) {
  const locale = params.locale

  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-6">
      <h1 className="font-display text-3xl font-black">{t(locale, "inscription")}</h1>
      <form
        action={async (formData: FormData) => {
          "use server"

          // Rate limiting : en tête de l'action, jamais au niveau du module
          const ip = clientIp(await headers())
          const { ok } = checkRateLimit(ip, "register")
          if (!ok) redirect(path(locale, "/auth/inscription?error=trop-de-tentatives"))

          const email = String(formData.get("email")).toLowerCase().trim()
          const password = String(formData.get("password"))
          const name = String(formData.get("name") ?? "")
          if (password.length < 8) redirect(path(locale, "/auth/inscription"))

          const exists = await prisma.user.findUnique({ where: { email } })
          if (exists) redirect(path(locale, "/auth/inscription?error=existe"))

          const passwordHash = await bcrypt.hash(password, 10)
          await prisma.user.create({
            data: { email, name, passwordHash, locale },
          })
          redirect(path(locale, "/auth/connexion"))
        }}
        className="mt-8 space-y-4"
      >
        <label className="block">
          <span className="text-sm font-medium">Nom</span>
          <input name="name" className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2" />
        </label>
        <label className="block">
          <span className="text-sm font-medium">Email</span>
          <input name="email" type="email" required className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2" />
        </label>
        <label className="block">
          <span className="text-sm font-medium">Mot de passe (8 caractères minimum)</span>
          <input name="password" type="password" required className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2" />
        </label>
        <button className="w-full rounded-lg bg-brand-700 px-6 py-3 font-semibold text-white hover:bg-brand-600">
          {t(locale, "inscription")}
        </button>
      </form>
      <p className="mt-6 text-sm text-neutral-600">
        <Link href={path(locale, "/auth/connexion")} className="text-brand-700 underline">
          {t(locale, "connexion")}
        </Link>
      </p>
    </main>
  )
}
