// ============================================================
//  Upload d'images — Cloudinary (production) ou disque (local)
// ============================================================
import { randomUUID } from "crypto"
import { mkdir, writeFile } from "fs/promises"
import { extname } from "path"

const ALLOWED = ["image/jpeg", "image/png", "image/webp"]
const MAX_BYTES = 2 * 1024 * 1024

export const ALLOWED_TYPES = ALLOWED
export const MAX_SIZE_MB = 2

export async function saveUpload(file: File): Promise<
  { url: string } | { error: string }
> {
  if (!ALLOWED.includes(file.type)) {
    return { error: "Format non accepté (jpeg, png ou webp)." }
  }
  if (file.size > MAX_BYTES) {
    return { error: `Fichier trop lourd (maximum ${MAX_SIZE_MB} Mo).` }
  }

  const buffer = Buffer.from(await file.arrayBuffer())

  // --- Cloudinary si configuré ---
  const cloud = process.env.CLOUDINARY_CLOUD_NAME
  const key = process.env.CLOUDINARY_API_KEY
  const secret = process.env.CLOUDINARY_API_SECRET

  if (cloud && key && secret) {
    const timestamp = Math.floor(Date.now() / 1000)
    const folder = "plateforme-sportif"

    // Signature SHA1 : folder + timestamp + secret
    const { createHash } = await import("crypto")
    const toSign = `folder=${folder}&timestamp=${timestamp}${secret}`
    const signature = createHash("sha1").update(toSign).digest("hex")

    const body = new FormData()
    body.append("file", `data:${file.type};base64,${buffer.toString("base64")}`)
    body.append("api_key", key)
    body.append("timestamp", String(timestamp))
    body.append("folder", folder)
    body.append("signature", signature)

    const res = await fetch(`https://api.cloudinary.com/v1_1/${cloud}/image/upload`, {
      method: "POST",
      body,
    })

    if (!res.ok) {
      const detail = await res.text()
      console.error("Cloudinary :", detail)
      return { error: "Envoi impossible pour le moment." }
    }

    const data = await res.json()
    return { url: data.secure_url as string }
  }

  // --- Repli local (développement) ---
  const ext = extname(file.name).toLowerCase().replace(/[^a-z0-9.]/g, "") || ".jpg"
  const name = `${randomUUID()}${ext}`
  await mkdir("public/uploads", { recursive: true })
  await writeFile(`public/uploads/${name}`, buffer)
  return { url: `/uploads/${name}` }
}
