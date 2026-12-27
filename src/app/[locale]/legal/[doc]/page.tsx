import { legalDoc } from "@/lib/legal"
import { path } from "@/lib/i18n"
import Link from "next/link"
import { notFound } from "next/navigation"

const TITLES: Record<string, string> = {
  cgu: "Conditions générales d'utilisation",
  confidentialite: "Politique de confidentialité",
  mentions: "Mentions légales",
}

export default function LegalDocPage({
  params,
}: {
  params: { locale: string; doc: string }
}) {
  const { locale, doc } = params
  if (!["cgu", "confidentialite", "mentions"].includes(doc)) notFound()

  const sections = legalDoc(doc as "cgu" | "confidentialite" | "mentions", locale)

  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <Link href={path(locale, "/legal")} className="text-sm text-neutral-500 hover:text-neutral-800">
        ← Informations légales
      </Link>

      <h1 className="mt-6 font-display text-3xl font-black">{TITLES[doc]}</h1>
      <p className="mt-2 text-sm text-neutral-500">
        Dernière mise à jour : décembre 2026
      </p>

      <div className="mt-10 space-y-8">
        {sections.map((s) => (
          <section key={s.h}>
            <h2 className="text-lg font-bold">{s.h}</h2>
            {s.p.map((line, i) => (
              <p key={i} className="mt-2 text-sm leading-relaxed text-neutral-700">
                {line}
              </p>
            ))}
          </section>
        ))}
      </div>
    </main>
  )
}
