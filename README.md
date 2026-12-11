# PANAF — Site vitrine

Site vitrine francophone du Groupe Panafricain et de la Société Civile Immobilière PANAF. Le projet présente les activités immobilières et de construction, les projets, les terrains et les moyens de contact de l’entreprise.

La documentation détaillée du fonctionnement, des routes, de l’architecture, du formulaire et du déploiement est disponible dans [`docs/documentation-projet.md`](docs/documentation-projet.md).

## Technologies

- Next.js App Router et React
- TypeScript
- Three.js avec React Three Fiber et Drei pour les scènes 3D
- GSAP / ScrollTrigger pour les séquences pilotées par le défilement
- Motion pour les transitions et animations d’interface
- Vitest et Playwright pour les tests

## Pages

| URL | Contenu |
| --- | --- |
| `/` | Accueil, présentation, projets et visite immersive |
| `/projets` | Projets immobiliers et de construction |
| `/terrains` | Terrains disponibles |
| `/services` | Services du groupe |
| `/galerie` | Galerie de réalisations |
| `/contact` | Coordonnées et formulaire de contact |
| `/toto` | Expérience de construction architecturale 3D |
| `/titi` | Animation vidéo de l’identité PANAF |

Les expériences `/toto` et `/titi` sont des pages de démonstration visuelle. Les rendus 3D illustrent un concept et ne représentent pas nécessairement un bien construit ou commercialisé par PANAF.

## Prérequis et installation

- Node.js 22
- npm 11 (version de référence : 11.6.2)

```bash
npm ci
npm run dev
```

Le serveur de développement est disponible à l’adresse affichée par Next.js, généralement `http://localhost:3000`.

## Configuration facultative de l’hébergement

Aucun fichier `.env` n’est requis pour lancer le site vitrine. Le formulaire de contact serveur nécessite une configuration sur l’hébergeur pour envoyer les demandes ; sans celle-ci, les coordonnées téléphoniques et l’adresse e-mail restent disponibles comme solutions de contact. Ne placez jamais de clés secrètes dans une variable `NEXT_PUBLIC_*` ou dans le dépôt.

| Variable | Utilité |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | URL canonique HTTPS du site, utilisée pour les URL canoniques, le sitemap et les métadonnées |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Numéro WhatsApp au format international sans `+` ni espaces, par exemple `237XXXXXXXXX` |
| `CONTACT_ENABLED` | Mettre à `true` uniquement après configuration et vérification du service de contact |
| `CONTACT_TO_EMAIL` | Adresse qui reçoit les demandes |
| `CONTACT_FROM_EMAIL` | Adresse expéditrice vérifiée auprès du fournisseur d’e-mail |
| `EMAIL_PROVIDER_API_KEY` | Clé serveur Resend |
| `RATE_LIMIT_URL` | URL HTTPS du service Redis REST utilisé pour limiter les demandes |
| `RATE_LIMIT_TOKEN` | Jeton serveur du service Redis REST |
| `SITE_INDEXABLE` | Autorise l’indexation seulement si la valeur est `true`, que `NEXT_PUBLIC_SITE_URL` est défini et que l’environnement est la production Vercel |
| `PANAF_SHOW_ORIGINALS` | Active les médias originaux uniquement lorsqu’ils ont été fournis et approuvés (`true`/`false`) |

Configure uniquement les variables nécessaires dans les paramètres de l’hébergeur. Active `CONTACT_ENABLED` après vérification de Resend et Redis ; active l’indexation après validation du domaine de production.

## Commandes

```bash
npm run dev           # Serveur de développement
npm run build         # Build Next.js
npm run start         # Sert le build local
npm run lint          # ESLint
npm run typecheck     # Vérification TypeScript
npm test              # Tests unitaires Vitest
npm run test:coverage # Tests Vitest avec couverture
npm run test:e2e      # Tests de navigateur Playwright
```

Pour Playwright, installer d’abord le navigateur requis :

```bash
npx playwright install chromium
```

## Architecture du code

- `src/app/` contient les routes, layouts, métadonnées, sitemap et API.
- `src/components/` contient les composants partagés, dont l’en-tête, le pied de page et les contrôles communs.
- `src/features/` regroupe les fonctionnalités par domaine : accueil, contact, galerie, terrains, visite et pages de démonstration.
- `src/scenes/` contient les scènes Three.js et les composants de rendu 3D.
- `src/data/` contient les contenus de démonstration et les médias optimisés.
- `src/lib/` contient les utilitaires partagés, la validation du formulaire et les métadonnées.
- `public/` contient les ressources servies directement par Next.js.
- `docs/` rassemble les décisions d’architecture, audits, critères de recette et consignes de déploiement.

Le contenu et les métadonnées sont rendus par Next.js. Les scènes WebGL sont chargées séparément et disposent de contenus de repli afin que les informations essentielles restent accessibles sans WebGL.

## Déploiement et points de vigilance

Le guide de déploiement détaillé se trouve dans [`docs/deployment.md`](docs/deployment.md). Il décrit le parcours Vercel, la configuration du domaine, du formulaire et de l’indexation.

Un déploiement Cloudflare Workers a échoué à cause d’un fichier vidéo de **80,2 Mio**, alors que la [limite officielle par asset est de 25 Mio](https://developers.cloudflare.com/workers/runtime-apis/bindings/assets/). Cette vidéo ne figure pas dans la copie locale actuelle du dépôt. Avant un nouvel essai Cloudflare, retrouve-la dans les fichiers utilisés par le build, puis compresse-la sous la limite ou héberge-la sur un stockage vidéo externe comme R2.

Avant la mise en production, valider les contenus commerciaux, les prix et disponibilités des terrains, les droits des images, les mentions légales, le formulaire réel, l’affichage mobile et les performances WebGL sur appareils physiques. Les visuels de démonstration ne doivent pas être présentés comme des photographies de biens réels.

## Collaboration

Le flux de travail décrit dans le dépôt est : branche de fonctionnalité → pull request vers `develop` → recette → pull request vers `main`. Consulter [`docs/branch-protection.md`](docs/branch-protection.md) et les documents de recette avant une livraison.
