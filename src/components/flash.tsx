export type FlashTone = "success" | "error" | "info"

const TONES: Record<FlashTone, string> = {
  success: "bg-green-50 text-green-700",
  error: "bg-red-50 text-red-700",
  info: "bg-neutral-100 text-neutral-700",
}

export default function Flash({
  tone = "success",
  children,
}: {
  tone?: FlashTone
  children: React.ReactNode
}) {
  return (
    <p className={`mt-4 rounded-lg px-4 py-3 text-sm font-medium ${TONES[tone]}`}>
      {children}
    </p>
  )
}

/** Table des messages, réutilisable partout. */
export const FLASH: Record<string, { tone: FlashTone; label: string }> = {
  saved: { tone: "success", label: "Enregistré." },
  profil: { tone: "success", label: "Profil enregistré." },
  commentaire: { tone: "success", label: "Commentaire publié après modération." },
  photo: { tone: "success", label: "Photo mise à jour." },
  don: { tone: "success", label: "Merci pour votre don !" },
  abonnement: { tone: "success", label: "Votre abonnement est actif." },
  deja: { tone: "error", label: "Un compte existe déjà avec cet email." },
  court: { tone: "error", label: "Mot de passe trop court (8 caractères minimum)." },
  identifiants: { tone: "error", label: "Email ou mot de passe incorrect, ou adresse non confirmée." },
  trop: { tone: "error", label: "Trop de tentatives. Réessayez dans un instant." },
  interdit: { tone: "error", label: "Vous n'avez pas accès à cette action." },
}
