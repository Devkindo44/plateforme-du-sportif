import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"
import { PrismaAdapter } from "@auth/prisma-adapter"
import bcrypt from "bcryptjs"
import { prisma } from "@/lib/prisma"
import "@/lib/env"

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: PrismaAdapter(prisma),
  session: {
    strategy: "database",
    maxAge: 30 * 24 * 60 * 60, // 30 jours
  },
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

        if (!user.emailVerified) return null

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
    async session({ session, user }) {
      if (session.user && user) {
        session.user.id = user.id
        const dbUser = await prisma.user.findUnique({
          where: { id: user.id },
          select: { role: true, tier: true, banned: true },
        })
        session.user.role = dbUser?.role ?? "FAN"
        session.user.tier = dbUser?.tier ?? "FREE"
        session.user.banned = dbUser?.banned ?? false
      }
      return session
    },
  },
  pages: { signIn: "/auth/connexion" },
})
