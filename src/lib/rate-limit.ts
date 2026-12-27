// ============================================================
//  Rate limiting en mémoire (par IP + par route)
//  Suffisant en mono-instance. Pour plusieurs instances,
//  remplacer le Map par Redis.
// ============================================================

type Bucket = { count: number; resetAt: number }

const buckets = new Map<string, Bucket>()

export type Limit = { max: number; windowMs: number }

/** Limites par usage. */
export const LIMITS: Record<string, Limit> = {
  login: { max: 10, windowMs: 60_000 },      // 10 tentatives / minute
  register: { max: 5, windowMs: 300_000 },   // 5 inscriptions / 5 min
  comment: { max: 10, windowMs: 60_000 },    // 10 commentaires / minute
  donation: { max: 10, windowMs: 300_000 },  // 10 dons / 5 min
  searchWeb: { max: 20, windowMs: 60_000 },  // 20 recherches / minute
}

/** Nettoie les seaux expirés (appelé à chaque vérification). */
function sweep(now: number) {
  buckets.forEach((bucket, key) => {
    if (bucket.resetAt <= now) buckets.delete(key)
  })
}


export function checkRateLimit(
  key: string,       // identifiant du demandeur (IP, email…)
  name: keyof typeof LIMITS,
): { ok: boolean; retryAfter: number } {
  const limit = LIMITS[name]
  const now = Date.now()
  sweep(now)

  const id = `${name}:${key}`
  const bucket = buckets.get(id)

  if (!bucket || bucket.resetAt <= now) {
    buckets.set(id, { count: 1, resetAt: now + limit.windowMs })
    return { ok: true, retryAfter: 0 }
  }

  if (bucket.count >= limit.max) {
    return { ok: false, retryAfter: Math.ceil((bucket.resetAt - now) / 1000) }
  }

  bucket.count++
  return { ok: true, retryAfter: 0 }
}

/** Récupère l'IP du demandeur derrière un proxy (Vercel, Cloudflare…). */
export function clientIp(headers: Headers): string {
  return (
    headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    headers.get("x-real-ip") ||
    "unknown"
  )
}
