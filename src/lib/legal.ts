// ============================================================
//  Textes légaux — FR / EN / ES / IT
//  Modèles adaptés à une plateforme sportive (abonnements + dons).
//  À faire relire par un professionnel du droit avant mise en production.
// ============================================================

export const LEGAL_LOCALES = ["fr", "en", "es", "it"] as const
export type LegalLocale = (typeof LEGAL_LOCALES)[number]

type Section = { h: string; p: string[] }
type Doc = Section[]

export const CGU: Record<LegalLocale, Doc> = {
  fr: [
    { h: "1. Objet", p: [
      "Les présentes conditions régissent l'utilisation de la plateforme, qui permet de suivre le parcours d'un athlète, d'accéder à des contenus (photos, vidéos, compétitions) et de soutenir l'athlète par un abonnement ou un don.",
      "Toute inscription vaut acceptation sans réserve des présentes conditions.",
    ]},
    { h: "2. Compte", p: [
      "L'utilisateur s'engage à fournir des informations exactes et à confirmer son adresse email. Un compte dont l'adresse n'est pas confirmée reste inactif.",
      "L'utilisateur est responsable de la confidentialité de son mot de passe. Tout usage du compte est réputé fait par son titulaire.",
    ]},
    { h: "3. Niveaux d'accès", p: [
      "La plateforme propose trois niveaux : Classique (gratuit), Gold et Premium (payants). Chaque contenu est associé à un niveau d'accès ; un utilisateur ne peut consulter que les contenus correspondant à son niveau ou à un niveau inférieur.",
      "Le niveau est attribué à la connexion sur la base de l'abonnement en cours.",
    ]},
    { h: "4. Abonnements", p: [
      "Les abonnements sont mensuels ou annuels, reconductibles tacitement jusqu'à résiliation. Le paiement est assuré par notre prestataire Stripe ; aucune donnée bancaire n'est conservée par la plateforme.",
      "L'utilisateur peut résilier à tout moment depuis son espace ; l'abonnement reste actif jusqu'à la fin de la période payée, sans remboursement de la période entamée.",
      "En cas d'échec de paiement, l'accès au niveau payant est suspendu puis le compte revient au niveau Classique.",
    ]},
    { h: "5. Dons", p: [
      "Les dons sont facultatifs, sans contrepartie, et ne donnent droit à aucun remboursement. Leur montant est libre dans la limite des plafonds techniques.",
      "L'utilisateur peut choisir de rester anonyme dans le mur des soutiens.",
    ]},
    { h: "6. Contenus et communauté", p: [
      "Les commentaires sont soumis à modération préalable. Sont interdits : propos injurieux, haineux, discriminatoires, publicitaires, ou portant atteinte aux droits de tiers.",
      "La plateforme peut masquer ou supprimer un contenu, et suspendre ou fermer un compte en cas de manquement, sans indemnité.",
    ]},
    { h: "7. Propriété intellectuelle", p: [
      "Les contenus publiés sont protégés par le droit d'auteur. Toute reproduction, diffusion ou revente sans autorisation est interdite.",
      "L'utilisateur conserve la propriété des éléments personnels qu'il publie (photo, présentation, liens) et en garantit la licéité.",
    ]},
    { h: "8. Responsabilité", p: [
      "La plateforme met en relation athlètes, coachs et publics. Elle n'est pas partie aux relations nouées entre eux et ne garantit ni la véracité des informations publiées par les utilisateurs, ni l'issue d'un recrutement.",
      "La plateforme ne peut être tenue responsable d'une interruption de service, d'une perte de données ou d'un dommage indirect.",
    ]},
    { h: "9. Droit applicable", p: [
      "Les présentes conditions sont soumises au droit français. En cas de litige, les parties recherchent une solution amiable avant toute action judiciaire.",
    ]},
  ],
  en: [
    { h: "1. Purpose", p: [
      "These terms govern use of the platform, which lets users follow an athlete's journey, access content (photos, videos, competitions) and support the athlete through a subscription or a donation.",
      "Registering constitutes full acceptance of these terms.",
    ]},
    { h: "2. Account", p: [
      "Users agree to provide accurate information and to confirm their email address. An unconfirmed account remains inactive.",
      "Users are responsible for keeping their password confidential. Any use of the account is deemed to be made by its holder.",
    ]},
    { h: "3. Access levels", p: [
      "The platform offers three levels: Classic (free), Gold and Premium (paid). Each piece of content is tied to an access level; a user may only view content matching their level or a lower one.",
      "The level is applied at sign-in, based on the active subscription.",
    ]},
    { h: "4. Subscriptions", p: [
      "Subscriptions are monthly or yearly and renew automatically until cancelled. Payment is handled by Stripe; no card data is stored by the platform.",
      "Users may cancel at any time from their account; the subscription stays active until the end of the paid period, with no refund for the period started.",
      "On payment failure, access to the paid level is suspended and the account reverts to Classic.",
    ]},
    { h: "5. Donations", p: [
      "Donations are voluntary, with no consideration, and are non-refundable. The amount is freely chosen within technical limits.",
      "Users may choose to remain anonymous on the supporters wall.",
    ]},
    { h: "6. Content and community", p: [
      "Comments are pre-moderated. Abusive, hateful, discriminatory, promotional content, or content infringing third-party rights is prohibited.",
      "The platform may hide or remove content and suspend or close an account for any breach, without compensation.",
    ]},
    { h: "7. Intellectual property", p: [
      "Published content is protected by copyright. Reproduction, distribution or resale without authorisation is prohibited.",
      "Users retain ownership of the personal material they publish (photo, presentation, links) and warrant that it is lawful.",
    ]},
    { h: "8. Liability", p: [
      "The platform connects athletes, coaches and audiences. It is not a party to their dealings and does not warrant the accuracy of user-published information or the outcome of any recruitment.",
      "The platform cannot be held liable for service interruption, data loss or indirect damage.",
    ]},
    { h: "9. Governing law", p: [
      "These terms are governed by French law. In the event of a dispute, the parties seek an amicable solution before any legal action.",
    ]},
  ],
  es: [
    { h: "1. Objeto", p: [
      "Estas condiciones regulan el uso de la plataforma, que permite seguir la trayectoria de un atleta, acceder a contenidos (fotos, vídeos, competiciones) y apoyarle mediante una suscripción o una donación.",
      "Registrarse implica la aceptación plena de estas condiciones.",
    ]},
    { h: "2. Cuenta", p: [
      "El usuario se compromete a facilitar información exacta y a confirmar su correo electrónico. Una cuenta no confirmada permanece inactiva.",
      "El usuario es responsable de la confidencialidad de su contraseña. Todo uso de la cuenta se atribuye a su titular.",
    ]},
    { h: "3. Niveles de acceso", p: [
      "La plataforma ofrece tres niveles: Clásico (gratuito), Gold y Premium (de pago). Cada contenido está asociado a un nivel; el usuario solo puede ver los contenidos de su nivel o inferior.",
      "El nivel se aplica al iniciar sesión, según la suscripción activa.",
    ]},
    { h: "4. Suscripciones", p: [
      "Las suscripciones son mensuales o anuales y se renuevan automáticamente hasta su cancelación. El pago lo gestiona Stripe; la plataforma no almacena datos bancarios.",
      "El usuario puede cancelar en cualquier momento; la suscripción sigue activa hasta el final del periodo pagado, sin reembolso del periodo iniciado.",
      "Si falla el pago, el acceso de pago se suspende y la cuenta vuelve al nivel Clásico.",
    ]},
    { h: "5. Donaciones", p: [
      "Las donaciones son voluntarias, sin contraprestación y no reembolsables. El importe es libre dentro de los límites técnicos.",
      "El usuario puede permanecer anónimo en el muro de apoyos.",
    ]},
    { h: "6. Contenidos y comunidad", p: [
      "Los comentarios se moderan previamente. Se prohíbe el contenido injurioso, de odio, discriminatorio, publicitario o que vulnere derechos de terceros.",
      "La plataforma puede ocultar o eliminar contenidos y suspender o cerrar cuentas en caso de incumplimiento, sin indemnización.",
    ]},
    { h: "7. Propiedad intelectual", p: [
      "Los contenidos publicados están protegidos por derechos de autor. Se prohíbe su reproducción, difusión o reventa sin autorización.",
      "El usuario conserva la propiedad de los elementos personales que publica (foto, presentación, enlaces) y garantiza su licitud.",
    ]},
    { h: "8. Responsabilidad", p: [
      "La plataforma pone en contacto a atletas, entrenadores y públicos. No es parte en las relaciones que se establezcan ni garantiza la veracidad de la información publicada por los usuarios.",
      "La plataforma no responde de interrupciones del servicio, pérdida de datos o daños indirectos.",
    ]},
    { h: "9. Ley aplicable", p: [
      "Estas condiciones se rigen por el derecho francés. En caso de litigio, las partes buscan una solución amistosa antes de cualquier acción judicial.",
    ]},
  ],
  it: [
    { h: "1. Oggetto", p: [
      "Le presenti condizioni regolano l'uso della piattaforma, che consente di seguire il percorso di un atleta, accedere a contenuti (foto, video, competizioni) e sostenerlo con un abbonamento o una donazione.",
      "La registrazione comporta l'accettazione integrale delle presenti condizioni.",
    ]},
    { h: "2. Account", p: [
      "L'utente si impegna a fornire informazioni esatte e a confermare il proprio indirizzo email. Un account non confermato resta inattivo.",
      "L'utente è responsabile della riservatezza della password. Ogni uso dell'account si presume effettuato dal titolare.",
    ]},
    { h: "3. Livelli di accesso", p: [
      "La piattaforma offre tre livelli: Classico (gratuito), Gold e Premium (a pagamento). Ogni contenuto è associato a un livello; l'utente può vedere solo i contenuti del proprio livello o inferiore.",
      "Il livello viene applicato all'accesso, in base all'abbonamento attivo.",
    ]},
    { h: "4. Abbonamenti", p: [
      "Gli abbonamenti sono mensili o annuali e si rinnovano automaticamente fino alla disdetta. Il pagamento è gestito da Stripe; la piattaforma non conserva dati bancari.",
      "L'utente può disdire in qualsiasi momento; l'abbonamento resta attivo fino alla fine del periodo pagato, senza rimborso del periodo iniziato.",
      "In caso di mancato pagamento, l'accesso al livello a pagamento viene sospeso e l'account torna al livello Classico.",
    ]},
    { h: "5. Donazioni", p: [
      "Le donazioni sono volontarie, senza corrispettivo e non rimborsabili. L'importo è libero entro i limiti tecnici.",
      "L'utente può scegliere di restare anonimo nella parete dei sostenitori.",
    ]},
    { h: "6. Contenuti e comunità", p: [
      "I commenti sono soggetti a moderazione preventiva. Sono vietati contenuti ingiuriosi, d'odio, discriminatori, pubblicitari o lesivi di diritti di terzi.",
      "La piattaforma può nascondere o eliminare contenuti e sospendere o chiudere account in caso di violazione, senza indennizzo.",
    ]},
    { h: "7. Proprietà intellettuale", p: [
      "I contenuti pubblicati sono protetti dal diritto d'autore. Riproduzione, diffusione o rivendita senza autorizzazione sono vietate.",
      "L'utente conserva la proprietà degli elementi personali che pubblica (foto, presentazione, link) e ne garantisce la liceità.",
    ]},
    { h: "8. Responsabilità", p: [
      "La piattaforma mette in contatto atleti, allenatori e pubblico. Non è parte dei rapporti instaurati e non garantisce la veridicità delle informazioni pubblicate dagli utenti.",
      "La piattaforma non risponde di interruzioni del servizio, perdita di dati o danni indiretti.",
    ]},
    { h: "9. Legge applicabile", p: [
      "Le presenti condizioni sono soggette al diritto francese. In caso di controversia, le parti cercano una soluzione amichevole prima di ogni azione giudiziaria.",
    ]},
  ],
}

export const PRIVACY: Record<LegalLocale, Doc> = {
  fr: [
    { h: "1. Responsable du traitement", p: [
      "Le responsable du traitement est l'éditeur de la plateforme, dont les coordonnées figurent dans les mentions légales.",
    ]},
    { h: "2. Données collectées", p: [
      "Compte : adresse email, nom, mot de passe chiffré, langue, niveau d'abonnement et rôle.",
      "Fiche athlète ou coach : sport, club, poste, catégorie, ville, pays, présentation, objectifs, photo et liens que vous renseignez volontairement.",
      "Paiements : identifiant client Stripe et statut d'abonnement. Aucune donnée de carte bancaire n'est reçue ni conservée par la plateforme.",
      "Navigation : adresse IP, utilisée uniquement pour limiter les abus (anti-spam, protection contre les tentatives de connexion).",
    ]},
    { h: "3. Finalités et bases légales", p: [
      "Exécution du contrat : gestion du compte, accès aux contenus, abonnements et dons.",
      "Consentement : publication d'une fiche visible des coachs, mur des soutiens, communications facultatives.",
      "Intérêt légitime : sécurité, prévention de la fraude, lutte contre le spam.",
    ]},
    { h: "4. Durée de conservation", p: [
      "Données de compte : pendant la durée d'utilisation, puis trois ans après la dernière activité.",
      "Pièces comptables liées aux paiements : dix ans, conformément aux obligations légales.",
      "Lien de vérification email : vingt-quatre heures s'il n'est pas utilisé.",
    ]},
    { h: "5. Destinataires", p: [
      "Stripe (paiements), Neon (hébergement de la base de données), l'hébergeur du site. Ces prestataires agissent sur instruction et sont liés par des clauses de confidentialité.",
      "Aucune donnée n'est vendue ni cédée à des fins publicitaires.",
    ]},
    { h: "6. Mineurs", p: [
      "La plateforme peut accueillir des informations concernant des joueurs mineurs. Pour un mineur de moins de quinze ans, le consentement d'un titulaire de l'autorité parentale est requis pour la publication d'une fiche.",
      "La publication d'une fiche est désactivée par défaut et n'est visible que des coachs connectés.",
      "Tout parent peut demander la suppression d'une fiche le concernant.",
    ]},
    { h: "7. Vos droits", p: [
      "Vous disposez d'un droit d'accès, de rectification, d'effacement, de limitation, d'opposition et de portabilité.",
      "Ces droits s'exercent par simple demande à l'adresse de contact. Une réponse est apportée dans un délai d'un mois.",
      "Vous pouvez également saisir la CNIL en cas de désaccord.",
    ]},
    { h: "8. Sécurité", p: [
      "Mots de passe chiffrés, connexions en HTTPS, contrôle d'accès par rôle et par niveau, limitation du nombre de requêtes, journalisation des actions d'administration.",
    ]},
    { h: "9. Cookies", p: [
      "Seuls des cookies strictement nécessaires sont utilisés : session de connexion et préférence de langue. Aucun cookie publicitaire.",
    ]},
  ],
  en: [
    { h: "1. Controller", p: [
      "The controller is the platform's publisher, whose details appear in the legal notice.",
    ]},
    { h: "2. Data collected", p: [
      "Account: email address, name, hashed password, language, subscription level and role.",
      "Athlete or coach profile: sport, club, position, category, city, country, presentation, goals, photo and links you voluntarily provide.",
      "Payments: Stripe customer identifier and subscription status. No card data is received or stored by the platform.",
      "Traffic: IP address, used only to limit abuse (anti-spam, protection against sign-in attempts).",
    ]},
    { h: "3. Purposes and legal bases", p: [
      "Performance of the contract: account management, access to content, subscriptions and donations.",
      "Consent: publishing a profile visible to coaches, supporters wall, optional communications.",
      "Legitimate interest: security, fraud prevention, spam control.",
    ]},
    { h: "4. Retention", p: [
      "Account data: for the duration of use, then three years after the last activity.",
      "Accounting records linked to payments: ten years, as required by law.",
      "Email verification link: twenty-four hours if unused.",
    ]},
    { h: "5. Recipients", p: [
      "Stripe (payments), Neon (database hosting), the site host. These providers act on instruction and are bound by confidentiality terms.",
      "No data is sold or transferred for advertising purposes.",
    ]},
    { h: "6. Minors", p: [
      "The platform may hold information about minor players. For a minor under fifteen, parental consent is required to publish a profile.",
      "Profile publication is off by default and visible only to signed-in coaches.",
      "Any parent may request deletion of a profile concerning their child.",
    ]},
    { h: "7. Your rights", p: [
      "You have the right to access, rectify, erase, restrict, object and port your data.",
      "These rights are exercised by a simple request to the contact address. A reply is given within one month.",
      "You may also lodge a complaint with your supervisory authority.",
    ]},
    { h: "8. Security", p: [
      "Hashed passwords, HTTPS connections, role- and level-based access control, request rate limiting, logging of administrative actions.",
    ]},
    { h: "9. Cookies", p: [
      "Only strictly necessary cookies are used: sign-in session and language preference. No advertising cookies.",
    ]},
  ],
  es: [
    { h: "1. Responsable", p: [
      "El responsable del tratamiento es el editor de la plataforma, cuyos datos figuran en el aviso legal.",
    ]},
    { h: "2. Datos recogidos", p: [
      "Cuenta: correo electrónico, nombre, contraseña cifrada, idioma, nivel de suscripción y rol.",
      "Ficha de atleta o entrenador: deporte, club, posición, categoría, ciudad, país, presentación, objetivos, foto y enlaces que facilite voluntariamente.",
      "Pagos: identificador de cliente Stripe y estado de la suscripción. La plataforma no recibe ni conserva datos de tarjeta.",
      "Navegación: dirección IP, usada solo para limitar abusos (antispam, protección frente a intentos de acceso).",
    ]},
    { h: "3. Finalidades y bases jurídicas", p: [
      "Ejecución del contrato: gestión de la cuenta, acceso a contenidos, suscripciones y donaciones.",
      "Consentimiento: publicación de una ficha visible para entrenadores, muro de apoyos, comunicaciones opcionales.",
      "Interés legítimo: seguridad, prevención del fraude, control del spam.",
    ]},
    { h: "4. Conservación", p: [
      "Datos de cuenta: durante el uso y tres años tras la última actividad.",
      "Documentos contables de pagos: diez años, según la ley.",
      "Enlace de verificación: veinticuatro horas si no se usa.",
    ]},
    { h: "5. Destinatarios", p: [
      "Stripe (pagos), Neon (alojamiento de la base de datos), el proveedor de alojamiento. Estos prestadores actúan por instrucción y están sujetos a confidencialidad.",
      "No se venden ni ceden datos con fines publicitarios.",
    ]},
    { h: "6. Menores", p: [
      "La plataforma puede contener información de jugadores menores. Para menores de quince años se requiere el consentimiento parental para publicar una ficha.",
      "La publicación está desactivada por defecto y solo la ven entrenadores con sesión iniciada.",
      "Cualquier progenitor puede solicitar la supresión de una ficha.",
    ]},
    { h: "7. Sus derechos", p: [
      "Derecho de acceso, rectificación, supresión, limitación, oposición y portabilidad.",
      "Se ejercen mediante solicitud a la dirección de contacto. Se responde en el plazo de un mes.",
      "Puede reclamar ante la autoridad de control competente.",
    ]},
    { h: "8. Seguridad", p: [
      "Contraseñas cifradas, conexiones HTTPS, control de acceso por rol y nivel, limitación de peticiones, registro de acciones de administración.",
    ]},
    { h: "9. Cookies", p: [
      "Solo cookies estrictamente necesarias: sesión y preferencia de idioma. Sin cookies publicitarias.",
    ]},
  ],
  it: [
    { h: "1. Titolare", p: [
      "Il titolare del trattamento è l'editore della piattaforma, i cui dati sono nelle note legali.",
    ]},
    { h: "2. Dati raccolti", p: [
      "Account: indirizzo email, nome, password cifrata, lingua, livello di abbonamento e ruolo.",
      "Scheda atleta o allenatore: sport, club, ruolo, categoria, città, paese, presentazione, obiettivi, foto e link forniti volontariamente.",
      "Pagamenti: identificativo cliente Stripe e stato dell'abbonamento. La piattaforma non riceve né conserva dati di carta.",
      "Navigazione: indirizzo IP, usato solo per limitare abusi (antispam, protezione dagli accessi).",
    ]},
    { h: "3. Finalità e basi giuridiche", p: [
      "Esecuzione del contratto: gestione dell'account, accesso ai contenuti, abbonamenti e donazioni.",
      "Consenso: pubblicazione di una scheda visibile agli allenatori, parete dei sostenitori, comunicazioni facoltative.",
      "Interesse legittimo: sicurezza, prevenzione delle frodi, controllo dello spam.",
    ]},
    { h: "4. Conservazione", p: [
      "Dati dell'account: per la durata dell'uso e tre anni dopo l'ultima attività.",
      "Documenti contabili dei pagamenti: dieci anni, come previsto dalla legge.",
      "Link di verifica email: ventiquattro ore se non utilizzato.",
    ]},
    { h: "5. Destinatari", p: [
      "Stripe (pagamenti), Neon (hosting del database), il fornitore di hosting. Questi soggetti agiscono su istruzione e sono vincolati alla riservatezza.",
      "Nessun dato è venduto o ceduto per finalità pubblicitarie.",
    ]},
    { h: "6. Minori", p: [
      "La piattaforma può contenere informazioni su giocatori minori. Per i minori di quattordici anni è necessario il consenso di chi esercita la responsabilità genitoriale per pubblicare una scheda.",
      "La pubblicazione è disattivata per impostazione predefinita ed è visibile solo agli allenatori autenticati.",
      "Qualsiasi genitore può chiedere la cancellazione di una scheda.",
    ]},
    { h: "7. I suoi diritti", p: [
      "Diritto di accesso, rettifica, cancellazione, limitazione, opposizione e portabilità.",
      "Si esercitano con semplice richiesta all'indirizzo di contatto. Si risponde entro un mese.",
      "Può proporre reclamo all'autorità di controllo competente.",
    ]},
    { h: "8. Sicurezza", p: [
      "Password cifrate, connessioni HTTPS, controllo degli accessi per ruolo e livello, limitazione delle richieste, registrazione delle azioni amministrative.",
    ]},
    { h: "9. Cookie", p: [
      "Solo cookie strettamente necessari: sessione e preferenza di lingua. Nessun cookie pubblicitario.",
    ]},
  ],
}

export const MENTIONS: Record<LegalLocale, Doc> = {
  fr: [
    { h: "Éditeur du site", p: [
      "SEMAR Jo",
      "8 avevue de la République, bonneuil sur marne, France",
      "ksemadev9@gmail.com",
    
    ]},
    { h: "Directeur de la publication", p: ["[Nom du responsable]"] },
    { h: "Hébergement", p: [
      "Vercel Inc. — 340 S Lemon Ave #4133, Walnut, CA 91789, États-Unis.",
      "Base de données : Neon Inc.",
    ]},
    { h: "Propriété intellectuelle", p: [
      "L'ensemble des contenus de ce site est protégé par le droit d'auteur. Toute reproduction sans autorisation écrite est interdite.",
    ]},
    { h: "Données personnelles", p: [
      "Le traitement des données est décrit dans la politique de confidentialité, accessible depuis cette page.",
    ]},
  ],
  en: [
    { h: "Site publisher", p: [
      "[Full name or company name]",
      "[Address]",
      "[Contact email]",
      "[Company registration number, if any]",
    ]},
    { h: "Publication manager", p: ["[Name]"] },
    { h: "Hosting", p: [
      "Vercel Inc. — 340 S Lemon Ave #4133, Walnut, CA 91789, United States.",
      "Database: Neon Inc.",
    ]},
    { h: "Intellectual property", p: [
      "All content on this site is protected by copyright. Reproduction without written authorisation is prohibited.",
    ]},
    { h: "Personal data", p: [
      "Data processing is described in the privacy policy, available from this page.",
    ]},
  ],
  es: [
    { h: "Editor del sitio", p: [
      "[Nombre o razón social]",
      "[Dirección]",
      "[Correo de contacto]",
      "[Número de registro, si procede]",
    ]},
    { h: "Director de la publicación", p: ["[Nombre]"] },
    { h: "Alojamiento", p: [
      "Vercel Inc. — 340 S Lemon Ave #4133, Walnut, CA 91789, Estados Unidos.",
      "Base de datos: Neon Inc.",
    ]},
    { h: "Propiedad intelectual", p: [
      "Todo el contenido de este sitio está protegido por derechos de autor. Se prohíbe su reproducción sin autorización escrita.",
    ]},
    { h: "Datos personales", p: [
      "El tratamiento de datos se describe en la política de privacidad, accesible desde esta página.",
    ]},
  ],
  it: [
    { h: "Editore del sito", p: [
      "[Nome e cognome o ragione sociale]",
      "[Indirizzo]",
      "[Email di contatto]",
      "[Numero di registrazione, se presente]",
    ]},
    { h: "Direttore della pubblicazione", p: ["[Nome]"] },
    { h: "Hosting", p: [
      "Vercel Inc. — 340 S Lemon Ave #4133, Walnut, CA 91789, Stati Uniti.",
      "Database: Neon Inc.",
    ]},
    { h: "Proprietà intellettuale", p: [
      "Tutti i contenuti del sito sono protetti dal diritto d'autore. La riproduzione senza autorizzazione scritta è vietata.",
    ]},
    { h: "Dati personali", p: [
      "Il trattamento dei dati è descritto nell'informativa sulla privacy, accessibile da questa pagina.",
    ]},
  ],
}

export function legalDoc(kind: "cgu" | "confidentialite" | "mentions", locale: string): Doc {
  const l = (LEGAL_LOCALES as readonly string[]).includes(locale)
    ? (locale as LegalLocale)
    : "fr"
  if (kind === "cgu") return CGU[l]
  if (kind === "confidentialite") return PRIVACY[l]
  return MENTIONS[l]
}
