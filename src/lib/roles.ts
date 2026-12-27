// ============================================================
//  Rôles — helpers partagés (athlète, coach, admin)
// ============================================================
export const ADMIN_ROLES = ["SUPER_ADMIN", "EDITOR", "MODERATOR"] as const
export const COACH_ROLES = ["SUPER_ADMIN", "EDITOR", "MODERATOR", "COACH"] as const

export function isAdmin(role?: string | null): boolean {
  return !!role && (ADMIN_ROLES as readonly string[]).includes(role)
}

export function isCoach(role?: string | null): boolean {
  return !!role && (COACH_ROLES as readonly string[]).includes(role)
}

/** Un athlète est tout utilisateur connecté (y compris un coach qui a sa fiche). */
export function canEditOwnAthleteProfile(role?: string | null): boolean {
  return !!role
}