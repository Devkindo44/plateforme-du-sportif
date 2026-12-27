const { PrismaClient } = require("@prisma/client")
const bcrypt = require("bcryptjs")

async function main() {
  const prisma = new PrismaClient()
  const users = await prisma.user.findMany({
    select: { email: true, role: true, tier: true, passwordHash: true },
  })
  console.log("Nombre d'utilisateurs:", users.length)
  for (const u of users) {
    console.log("---")
    console.log("email:", u.email)
    console.log("role:", u.role, "| tier:", u.tier)
    console.log("hash present:", !!u.passwordHash, "| taille:", u.passwordHash ? u.passwordHash.length : 0)
    if (u.passwordHash) {
      console.log("mot de passe correct:", bcrypt.compareSync("MonMotDePasse123", u.passwordHash))
    }
  }
  await prisma.$disconnect()
}

main()
