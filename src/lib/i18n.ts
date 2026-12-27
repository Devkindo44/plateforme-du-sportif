// ============================================================
//  i18n — 4 langues : FR, EN, ES, IT
// ============================================================
export const LOCALES = ["fr", "en", "es", "it"] as const
export type Locale = (typeof LOCALES)[number]
export const DEFAULT_LOCALE: Locale = "fr"

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value)
}

type Dict = Record<string, string>

export const DICT: Record<Locale, Dict> = {
  fr: {
    site: "Athlète",
    accueil: "Accueil",
    connexion: "Connexion",
    inscription: "Créer un compte",
    abonnement: "Abonnement",
    administration: "Administration",
    deconnexion: "Se déconnecter",
    hero_sur: "Athlète en devenir",
    hero_titre: "Vivez le parcours.",
    hero_titre2: "Rejoignez la communauté.",
    hero_sous: "Contenus exclusifs, compétitions, coulisses et soutien direct.",
    devenir_fan: "Devenir fan",
    se_connecter: "Se connecter",
    connecte: "Connecté",
    offres_titre: "Trois niveaux, un seul objectif",
    offres_sous: "Choisissez le niveau d'accès qui vous correspond.",
    choisir: "Choisir",
    tier_free: "Classique",
    tier_gold: "Gold",
    tier_premium: "Premium",
    competitions: "Prochaines compétitions",
    aucune_competition: "Aucune compétition pour le moment.",
    medias: "Médias",
    aucun_media: "Aucun média accessible pour votre niveau.",
    medias_reserves: "média(s) réservé(s) à un niveau supérieur.",
    passer_gold: "Passer Gold ou Premium",
    commentaires: "Commentaires",
    aucun_commentaire: "Aucun commentaire. Soyez le premier à réagir.",
    ajouter_commentaire: "Ajouter un commentaire",
    commentaire_moderation: "Votre commentaire sera publié après modération.",
    envoyer: "Envoyer",
    connectez_vous_commenter: "Connectez-vous pour commenter.",
    voir_competition: "Voir la compétition",
    resultat: "Résultat",
    date_a_venir: "Date à venir",
    medias_admin: "Médias",
    competitions_admin: "Compétitions",
    moderation: "Modération des commentaires",
    dashboard: "Dashboard administrateur",
    retour_accueil: "Retour à l'accueil",
    mon_abonnement: "Mon abonnement",
    langue: "Langue",
  },
  en: {
    site: "Athlete",
    accueil: "Home",
    connexion: "Sign in",
    inscription: "Create account",
    abonnement: "Plans",
    administration: "Admin",
    deconnexion: "Sign out",
    hero_sur: "Rising athlete",
    hero_titre: "Follow the journey.",
    hero_titre2: "Join the community.",
    hero_sous: "Exclusive content, competitions, behind the scenes and direct support.",
    devenir_fan: "Become a fan",
    se_connecter: "Sign in",
    connecte: "Signed in",
    offres_titre: "Three levels, one goal",
    offres_sous: "Choose the access level that suits you.",
    choisir: "Choose",
    tier_free: "Classic",
    tier_gold: "Gold",
    tier_premium: "Premium",
    competitions: "Upcoming competitions",
    aucune_competition: "No competition yet.",
    medias: "Media",
    aucun_media: "No media available for your level.",
    medias_reserves: "media item(s) reserved for a higher level.",
    passer_gold: "Upgrade to Gold or Premium",
    commentaires: "Comments",
    aucun_commentaire: "No comments yet. Be the first to react.",
    ajouter_commentaire: "Add a comment",
    commentaire_moderation: "Your comment will be published after moderation.",
    envoyer: "Send",
    connectez_vous_commenter: "Sign in to comment.",
    voir_competition: "Watch the competition",
    resultat: "Result",
    date_a_venir: "Date to come",
    medias_admin: "Media",
    competitions_admin: "Competitions",
    moderation: "Comment moderation",
    dashboard: "Admin dashboard",
    retour_accueil: "Back to home",
    mon_abonnement: "My subscription",
    langue: "Language",
  },
  es: {
    site: "Atleta",
    accueil: "Inicio",
    connexion: "Iniciar sesión",
    inscription: "Crear cuenta",
    abonnement: "Suscripción",
    administration: "Administración",
    deconexion_placeholder: "",
    deconnexion: "Cerrar sesión",
    hero_sur: "Atleta emergente",
    hero_titre: "Vive el recorrido.",
    hero_titre2: "Únete a la comunidad.",
    hero_sous: "Contenido exclusivo, competiciones, entre bastidores y apoyo directo.",
    devenir_fan: "Hazte fan",
    se_connecter: "Iniciar sesión",
    connecte: "Conectado",
    offres_titre: "Tres niveles, un objetivo",
    offres_sous: "Elige el nivel de acceso que te corresponda.",
    choisir: "Elegir",
    tier_free: "Clásico",
    tier_gold: "Gold",
    tier_premium: "Premium",
    competitions: "Próximas competiciones",
    aucune_competition: "Aún no hay competiciones.",
    medias: "Medios",
    aucun_media: "No hay medios disponibles para tu nivel.",
    medias_reserves: "medio(s) reservado(s) para un nivel superior.",
    passer_gold: "Pasar a Gold o Premium",
    commentaires: "Comentarios",
    aucun_commentaire: "Sin comentarios. Sé el primero en reaccionar.",
    ajouter_commentaire: "Añadir un comentario",
    commentaire_moderation: "Tu comentario se publicará tras la moderación.",
    envoyer: "Enviar",
    connectez_vous_commenter: "Inicia sesión para comentar.",
    voir_competition: "Ver la competición",
    resultat: "Resultado",
    date_a_venir: "Fecha por confirmar",
    medias_admin: "Medios",
    competitions_admin: "Competiciones",
    moderation: "Moderación de comentarios",
    dashboard: "Panel de administración",
    retour_accueil: "Volver al inicio",
    mon_abonnement: "Mi suscripción",
    langue: "Idioma",
  },
  it: {
    site: "Atleta",
    accueil: "Home",
    connexion: "Accedi",
    inscription: "Crea un account",
    abonnement: "Abbonamento",
    administration: "Amministrazione",
    deconnexion: "Esci",
    hero_sur: "Atleta emergente",
    hero_titre: "Vivi il percorso.",
    hero_titre2: "Unisciti alla comunità.",
    hero_sous: "Contenuti esclusivi, competizioni, dietro le quinte e sostegno diretto.",
    devenir_fan: "Diventa fan",
    se_connecter: "Accedi",
    connecte: "Connesso",
    offres_titre: "Tre livelli, un obiettivo",
    offres_sous: "Scegli il livello di accesso che fa per te.",
    choisir: "Scegli",
    tier_free: "Classico",
    tier_gold: "Gold",
    tier_premium: "Premium",
    competitions: "Prossime competizioni",
    aucune_competition: "Nessuna competizione al momento.",
    medias: "Media",
    aucun_media: "Nessun media disponibile per il tuo livello.",
    medias_reserves: "media riservati a un livello superiore.",
    passer_gold: "Passa a Gold o Premium",
    commentaires: "Commenti",
    aucun_commentaire: "Nessun commento. Sii il primo a reagire.",
    ajouter_commentaire: "Aggiungi un commento",
    commentaire_moderation: "Il tuo commento sarà pubblicato dopo la moderazione.",
    envoyer: "Invia",
    connectez_vous_commenter: "Accedi per commentare.",
    voir_competition: "Guarda la competizione",
    resultat: "Risultato",
    date_a_venir: "Data da definire",
    medias_admin: "Media",
    competitions_admin: "Competizioni",
    moderation: "Moderazione dei commenti",
    dashboard: "Pannello di amministrazione",
    retour_accueil: "Torna alla home",
    mon_abonnement: "Il mio abbonamento",
    langue: "Lingua",
  },
}

/** Traduit une clé pour une locale donnée (repli sur le français, puis la clé). */
export function t(locale: string, key: string): string {
  const l = isLocale(locale) ? locale : DEFAULT_LOCALE
  return DICT[l]?.[key] ?? DICT[DEFAULT_LOCALE][key] ?? key
}

/** Préfixe un chemin interne avec la locale : "/abonnement" -> "/it/abonnement". */
export function path(locale: string, href: string): string {
  const l = isLocale(locale) ? locale : DEFAULT_LOCALE
  const clean = href.startsWith("/") ? href : `/${href}`
  if (clean === "/") return `/${l}`
  return `/${l}${clean}`
}

// ============================================================
//  Traduction des contenus éditoriaux (table Translation)
// ============================================================
import { prisma } from "@/lib/prisma"

/**
 * Renvoie le titre traduit d'une entité pour une locale donnée,
 * avec repli sur le titre original si aucune traduction n'existe.
 */
export async function translatedTitle(
  entityType: string,
  entityId: string,
  locale: string,
  fallback: string,
): Promise<string> {
  const tr = await prisma.translation.findUnique({
    where: {
      entityType_entityId_locale: { entityType, entityId, locale },
    },
    select: { title: true },
  })
  return tr?.title ?? fallback
}

/**
 * Variante pour une liste : une seule requête pour plusieurs entités.
 * Renvoie un dictionnaire entityId -> titre traduit.
 */
export async function translatedTitles(
  entityType: string,
  entityIds: string[],
  locale: string,
): Promise<Record<string, string>> {
  if (entityIds.length === 0) return {}
  const rows = await prisma.translation.findMany({
    where: { entityType, entityId: { in: entityIds }, locale },
    select: { entityId: true, title: true },
  })
  return Object.fromEntries(rows.map((r) => [r.entityId, r.title]))
}
