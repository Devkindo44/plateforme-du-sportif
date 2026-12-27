# ============================================================
#  Plateforme Sportif — Déploiement
# ============================================================

## 1. Prérequis locaux
- Node.js 18.18+ / 20+
- Un compte Stripe, un projet Google Cloud (OAuth), une base PostgreSQL

## 2. Installation
```bash
npm install
cp .env.example .env.local   # puis remplissez les valeurs réelles
npx prisma migrate dev --name init
npm run dev                  # http://localhost:3000
```

## 3. Variables d'environnement
| Variable | Description |
|---|---|
| `DATABASE_URL` | Chaîne de connexion PostgreSQL |
| `AUTH_SECRET` | `openssl rand -base64 32` |
| `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | Identifiants OAuth Google |
| `STRIPE_SECRET_KEY` | Clé secrète Stripe (test ou live) |
| `STRIPE_WEBHOOK_SECRET` | Secret du webhook (`whsec_...`) |
| `NEXT_PUBLIC_APP_URL` | URL publique de l'application |

## 4. Hébergement

### Front-end — Vercel
1. Poussez le dépôt sur GitHub.
2. Importez-le dans Vercel.
3. Build command : `prisma generate && next build` (déjà dans `package.json`).
4. Ajoutez toutes les variables d'environnement ci-dessus.
5. Déployez.

### Base de données — Railway / Neon / Supabase
Créez une base PostgreSQL, puis lancez les migrations :
```bash
npx prisma migrate deploy
```
Renseignez la `DATABASE_URL` produite dans Vercel ET dans votre environnement local.

## 5. Stripe — configuration
1. Créez les produits + Prices (Gold mensuel/annuel, Premium mensuel/annuel).
2. Créez le webhook :
   - URL : `https://votre-domaine/api/stripe/webhook`
   - Événements : `customer.subscription.created`, `customer.subscription.updated`,
     `customer.subscription.deleted`, `payment_intent.succeeded`, `payment_intent.payment_failed`
3. Copiez `whsec_...` dans `STRIPE_WEBHOOK_SECRET`.
4. Mettez à jour `tierFromPrice()` (webhook) et `PRICES` (actions) avec vos vrais `price_` id.

## 6. Google OAuth
1. Sur console.cloud.google.com, créez des identifiants OAuth 2.0.
2. URI de redirection : `https://votre-domaine/api/auth/callback/google`
3. Copiez l'ID client et le secret.

## 7. Production
```bash
npm run build
npm run start
```
Ou laissez Vercel gérer le build. Pensez à recréer le webhook Stripe en mode **live** avec
la clé de production.

## 8. Sécurité — checklist rapide
- [ ] HTTPS actif (Vercel fournit TLS par défaut)
- [ ] `AUTH_SECRET` fort et unique en production
- [ ] Webhook Stripe : signature vérifiée (`constructEvent`)
- [ ] Clés Stripe **test** en dev, **live** en prod (ne jamais mélanger)
- [ ] Rate limiting ajouté sur `/auth`, `/api/stripe/webhook`, commentaires
- [ ] CSP finalisée selon vos besoins exacts