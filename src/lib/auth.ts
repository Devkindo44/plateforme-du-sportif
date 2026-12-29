import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"
import bcrypt from "bcryptjs"
import { prisma } from "@/lib/prisma"
import "@/lib/env"

export const { handlers, auth, signIn, signOut } = NextAuth({
  session: { strategy: "jwt" },
  secret: process.env.AUTH_SECRET,
  providers: [
    Credentials({
      name: "Email",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Mot de passe", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null

        const user = await prisma.user.findUnique({
          where: { email: String(credentials.email).toLowerCase() },
        })
        if (!user || !user.passwordHash) return null
        if (user.banned) return null

        const ok = await bcrypt.compare(
          String(credentials.password),
          user.passwordHash,
        )
        if (!ok) return null
        // Vérification email désactivée pour les tests
        // À réactiver avant l'ouverture publique
        // // if (!user.emailVerified) return null

        return {
          id: user.id,
          email: user.email,
          name: user.name ?? user.email,
          role: user.role,
          tier: user.tier,
        }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.sub = user.id as string
        const dbUser = await prisma.user.findUnique({
          where: { id: user.id as string },
          select: { role: true, tier: true, banned: true },
        })
        token.role = dbUser?.role ?? "FAN"
        token.tier = dbUser?.tier ?? "FREE"
        token.banned = dbUser?.banned ?? false
      }
      return token
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.sub as string
        session.user.role = (token.role as string) ?? "FAN"
        session.user.tier = (token.tier as string) ?? "FREE"
        session.user.banned = (token.banned as boolean) ?? false
      }
      return session
    },
  },
  pages: { signIn: "/auth/connexion" },
})
