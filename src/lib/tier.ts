import { auth } from "@/lib/auth"

export type Tier = "FREE" | "GOLD" | "PREMIUM"

const TIER_RANK: Record<Tier, number> = { FREE: 0, GOLD: 1, PREMIUM: 2 }

export function tierRank(tier: string): number {
  return TIER_RANK[(tier as Tier) ?? "FREE"] ?? 0
}

/** Un contenu est accessible si le rang du visiteur atteint celui requis. */
export function canAccess(viewerTier: string, requiredTier: string): boolean {
  return tierRank(viewerTier) >= tierRank(requiredTier)
}

/** Filtre une liste de contenus selon le tier du visiteur. */
export function filterByTier<T extends { accessTier: string }>(
  items: T[],
  viewerTier: string,
): T[] {
  return items.filter((i) => canAccess(viewerTier, i.accessTier))
}

/** Renvoie le tier de l'utilisateur connecté ("FREE" par défaut). */
export async function getViewerTier(): Promise<Tier> {
  const session = await auth()
  return (session?.user?.tier ?? "FREE") as Tier
}

/** Vérifie l'accès : renvoie l'utilisateur si le tier requis est atteint, sinon null. */
export async function requireTier(required: Tier) {
  const session = await auth()
  if (!session?.user) return null
  if (session.user.banned) return null
  const userTier = (session.user.tier ?? "FREE") as Tier
  return TIER_RANK[userTier] >= TIER_RANK[required] ? session.user : null
}

export async function requireRole(...roles: string[]) {
  const session = await auth()
  if (!session?.user) return null
  return roles.includes(session.user.role as string) ? session.user : null
}
