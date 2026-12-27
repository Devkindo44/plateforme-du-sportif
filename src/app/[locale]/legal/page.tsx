import { t, path } from "@/lib/i18n"
import Link from "next/link"

type Doc = { slug: string; title: string; body: string[] }

export default function LegalIndexPage({ params }: { params: { locale: string } }) {
  const locale = params.locale

  const docs: Doc[] = [
    { slug: "cgu", title: "Conditions générales", body: [] },
    { slug: "confidentialite", title: "Politique de confidentialité", body: [] },
    { slug: "mentions", title: "Mentions légales", body: [] },
  ]

  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="font-display text-3xl font-black">Informations légales</h1>
      <ul className="mt-8 space-y-3">
        {docs.map((d) => (
          <li key={d.slug}>
            <Link
              href={path(locale, `/legal/${d.slug}`)}
              className="font-medium text-brand-700 underline"
            >
              {d.title}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  )
}
