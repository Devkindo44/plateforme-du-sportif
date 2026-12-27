// Types augmentés pour NextAuth (session.user : id, role, tier, banned)
import "next-auth"
import { DefaultSession } from "next-auth"

declare module "next-auth" {
  interface Session {
    user: {
      id: string
      role: string
      tier: string
      banned: boolean
    } & DefaultSession["user"]
  }
}