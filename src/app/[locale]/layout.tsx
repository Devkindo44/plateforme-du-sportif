import { LOCALES, isLocale } from "@/lib/i18n"
import { notFound } from "next/navigation"
import SiteHeader from "@/components/site-header"

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }))
}

export default function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: { locale: string }
}) {
  if (!isLocale(params.locale)) notFound()

  return (
    <div lang={params.locale}>
      <SiteHeader locale={params.locale} />
      {children}
    </div>
  )
}
