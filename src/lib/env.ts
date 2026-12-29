// Vérifie au démarrage que les secrets critiques sont présents et sains.
// Vercel exécute ce module au premier import : un secret manquant arrête le déploiement
// au lieu de démarrer avec une sécurité cassée.

const REQUIRED = ["AUTH_SECRET", "DATABASE_URL"] as const
const MIN_SECRET_LENGTH = 32

for (const key of REQUIRED) {
  const value = process.env[key]
  if (!value || value.trim().length === 0) {
    throw new Error(`Variable critique manquante : ${key}`)
  }
}

const secret = process.env.AUTH_SECRET!
if (secret.length < MIN_SECRET_LENGTH) {
  throw new Error(
    `AUTH_SECRET trop court (${secret.length} caractères, ${MIN_SECRET_LENGTH} minimum)`,
  )
}
