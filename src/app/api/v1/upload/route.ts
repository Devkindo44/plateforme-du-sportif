import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { saveUpload } from "@/lib/uploads"
import { checkRateLimit, clientIp } from "@/lib/rate-limit"

export async function POST(req: NextRequest) {
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Connexion requise" }, { status: 401 })
  }

  const origin = req.headers.get("origin")
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host")
  const allowed = process.env.NEXT_PUBLIC_APP_URL ?? ""

  if (origin && allowed && !allowed.startsWith(origin)) {
    return NextResponse.json({ error: "Origine non autorisée" }, { status: 403 })
  }


  const ip = clientIp(req.headers)
  const { ok } = checkRateLimit(ip, "register")
  if (!ok) {
    return NextResponse.json({ error: "Trop d'envois, patientez." }, { status: 429 })
  }

  const formData = await req.formData()
  const file = formData.get("file")
  if (!(file instanceof File)) {
    return NextResponse.json({ error: "Aucun fichier reçu" }, { status: 400 })
  }

  const result = await saveUpload(file)
  if ("error" in result) {
    return NextResponse.json(result, { status: 400 })
  }
  return NextResponse.json(result)
}
