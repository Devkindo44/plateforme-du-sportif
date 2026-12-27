export const LOCALES = ["fr", "en", "es", "it"] as const
export type Locale = (typeof LOCALES)[number]
export const DEFAULT_LOCALE: Locale = "fr"

export const DICT: Record<Locale, Record<string, string>> = {
  fr: {
    connexion: "Connexion",
    inscription: "Créer un compte",
    abonnement: "Abonnement",
    administration: "Administration",
    deconnexion: "Se déconnecter",
    competitions: "Prochaines compétitions",
    medias: "Médias",
    commentaires: "Commentaires",
    accueil: "Accueil",
  },
  en: {
    connexion: "Sign in",
    inscription: "Create account",
    abonnement: "Plans",
    administration: "Admin",
    deconnexion: "Sign out",
    competitions: "Upcoming competitions",
    medias: "Media",
    commentaires: "Comments",
    accueil: "Home",
  },
  es: {
    connexion: "Iniciar sesión",
    inscription: "Crear cuenta",
    abonnement: "Suscripción",
    administration: "Administración",
    deconnexion: "Cerrar sesión",
    competitions: "Próximas competiciones",
    medias: "Medios",
    commentaires: "Comentarios",
    accueil: "Inicio",
  },
  it: {
    connexion: "Accedi",
    inscription: "Crea un account",
    abonnement: "Abbonamento",
    administration: "Amministrazione",
    deconnexion: "Esci",
    competitions: "Prossime competizioni",
    medias: "Media",
    commentaires: "Commenti",
    accueil: "Home",
  },
}

export function t(locale: Locale, key: string): string {
  return DICT[locale]?.[key] ?? DICT[DEFAULT_LOCALE][key] ?? key
}
