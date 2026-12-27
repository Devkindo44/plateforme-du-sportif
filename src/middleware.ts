// ============================================================
//  Middleware — détection de langue + protection de /admin
// ============================================================
import { auth } from "@/lib/auth"
import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

const LOCALES = ["fr", "en", "es", "it"]
const DEFAULT_LOCALE = "fr"

function detectLocale(req: NextRequest): string {
  // 1. Cookie de préférence
  const cookie = req.cookies.get("locale")?.value
  if (cookie && LOCALES.includes(cookie)) return cookie

  // 2. En-tête Accept-Language du navigateur
  const header = req.headers.get("accept-language") ?? ""
  for (const part of header.split(",")) {
    const code = part.trim().slice(0, 2).toLowerCase()
    if (LOCALES.includes(code)) return code
  }

  return DEFAULT_LOCALE
}

export default auth((req) => {
  const { nextUrl } = req
  const segments = nextUrl.pathname.split("/").filter(Boolean)
  const first = segments[0]

  // Redirige "/" et toute route sans locale vers la langue détectée
  if (!first || !LOCALES.includes(first)) {
    const locale = detectLocale(req as NextRequest)
    return NextResponse.redirect(
      new URL(`/${locale}${nextUrl.pathname === "/" ? "" : nextUrl.pathname}`, req.url),
    )
  }

  // Protection des routes admin par rôle
  if (segments[1] === "admin") {
    const role = (req.auth?.user as { role?: string } | undefined)?.role
    if (role !== "SUPER_ADMIN" && role !== "EDITOR" && role !== "MODERATOR") {
      const url = new URL(`/${first}/auth/connexion`, req.url)
      url.searchParams.set("callbackUrl", nextUrl.pathname)
      return NextResponse.redirect(url)
    }
  }

  return NextResponse.next()
})

export const config = {
  matcher: ["/((?!api|_next|favicon.ico|.*\\..*).*)"],
}