import { randomUUID } from "crypto"
import { mkdir, writeFile } from "fs/promises"
import { extname } from "path"

const ALLOWED = ["image/jpeg", "image/png", "image/webp"]
const MAX_BYTES = 2 * 1024 * 1024 // 2 Mo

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

  // Le nom d'origine n'est jamais conservé : on ne garde que l'extension
  const ext = extname(file.name).toLowerCase().replace(/[^a-z0-9.]/g, "") || ".jpg"
  const name = `${randomUUID()}${ext}`

  await mkdir("public/uploads", { recursive: true })
  const buffer = Buffer.from(await file.arrayBuffer())
  await writeFile(`public/uploads/${name}`, buffer)

  return { url: `/uploads/${name}` }
}
