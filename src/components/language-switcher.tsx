"use client"

import { usePathname, useRouter } from "next/navigation"
import { LOCALES } from "@/lib/i18n"

export default function LanguageSwitcher({ current }: { current: string }) {
  const router = useRouter()
  const pathname = usePathname()

  function change(locale: string) {
    document.cookie = `locale=${locale};path=/;max-age=31536000`
    const segments = pathname.split("/").filter(Boolean)
    if (segments.length === 0) {
      router.push(`/${locale}`)
      return
    }
    segments[0] = locale
    router.push("/" + segments.join("/"))
  }

  return (
    <select
      value={current}
      onChange={(e) => change(e.target.value)}
      className="rounded-lg border border-neutral-300 px-2 py-1 text-sm"
      aria-label="Langue / Language"
    >
      {LOCALES.map((l) => (
        <option key={l} value={l}>
          {l.toUpperCase()}
        </option>
      ))}
    </select>
  )
}