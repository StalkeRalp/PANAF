# Documentation détaillée — PANAF

## 1. Présentation

Ce dépôt contient le site vitrine du Groupe Panafricain et de la Société Civile Immobilière PANAF. Il présente les activités, projets, références foncières, visuels et coordonnées de l’entreprise. Le site est en français et fonctionne sans base de données métier.

Les pages `/toto` et `/titi` sont des expériences visuelles annexes. Les modèles 3D, plans et perspectives sont des illustrations conceptuelles, sauf indication explicite contraire. Ils ne doivent pas être interprétés comme des photographies, plans cadastraux, biens disponibles ou engagements contractuels.

## 2. Technologies utilisées

| Technologie | Rôle |
| --- | --- |
| Next.js App Router 16 | Routage, rendu serveur, métadonnées et endpoints HTTP |
| React 19 | Composants et interactions d’interface |
| TypeScript | Typage statique du code |
| Three.js, React Three Fiber et Drei | Rendu des scènes architecturales 3D |
| GSAP et ScrollTrigger | Progression des scènes et récits en fonction du défilement |
| Motion | Animations d’interface et transitions |
| Vitest | Tests unitaires et tests d’intégration serveur |
| Playwright | Tests de parcours dans un navigateur |

Le code de l’interface est principalement dans `src/`. Les ressources directement servies sont dans `public/`; les documents de conception et de recette sont dans `docs/`.

## 3. Pages et parcours

| Route | Contenu et comportement |
| --- | --- |
| `/` | Page d’accueil : introduction vidéo, séquence architecturale au scroll, présentation, activités et visite immersive |
| `/services` | Six domaines d’activité présentés sous forme de cartes avec des liens de contact contextualisés |
| `/projets` | Présentation des projets de lotissement d’Ekabita et de villa à Ekabita |
| `/terrains` | Tableau responsive de trois références foncières avec superficies et prix indicatifs |
| `/galerie` | Galerie filtrable par Architecture, Chantiers, Industrie, Intérieurs et Publications |
| `/contact` | Coordonnées, liens téléphoniques et e-mail, WhatsApp si un numéro valide est configuré, formulaire |
| `/toto` | Animation 3D en quatre phases, du plan à la villa terminée |
| `/titi` | Lecture plein écran de la vidéo d’identité PANAF |

La navigation principale est définie dans `src/components/layout/Header.tsx`. « À propos » cible la section `#architecture` de l’accueil. La route `/a-propos` n’existe pas actuellement.

Le pied de page, partagé par les pages, contient les coordonnées, la carte Google Maps cliquable et le bouton « Commencer une visite ».

## 4. Structure du dépôt

```text
src/
├── app/                    Routes Next.js, styles globaux et endpoints API
│   ├── api/contact/        Traitement serveur du formulaire
│   ├── api/panaf-media/    Livraison des médias encodés dans les données
│   ├── contact/            Page Contact
│   ├── galerie/            Page Galerie
│   ├── projets/             Page Projets
│   ├── services/            Page Services
│   ├── terrains/            Page Terrains
│   ├── titi/                Expérience vidéo du logo
│   └── toto/                Expérience architecturale 3D
├── components/
│   ├── layout/             En-tête, pied de page et transitions de routes
│   └── ui/                 Contrôles, données structurées et composants communs
├── data/                   Données de présentation et médias optimisés
├── features/               Fonctionnalités organisées par domaine
├── lib/                    Validation, métadonnées, URL et paramètres de scroll
└── scenes/                 Scènes Three.js et modèles procéduraux
public/                     Vidéos, SVG, images et autres ressources statiques
docs/                       Architecture, recette, audits et documentation
```

### Fichiers de référence

- `src/data/content.ts` : services, projets et terrains affichés sur le site.
- `src/data/company.ts` : nom, adresse, e-mail, téléphones, horaires et format WhatsApp.
- `src/lib/contact.ts` : validation des données du formulaire.
- `src/lib/site.ts` : URL du site et condition d’indexation.
- `src/lib/scrollPacing.ts` : distances de défilement des animations narratives.
- `src/app/layout.tsx` : layout partagé, polices, métadonnées globales, en-tête, pied de page et feuilles CSS.
- `src/app/responsive.css` : règles finales de mise en page pour écrans étroits, tablettes, paysage et grands écrans.
- `src/app/icon.svg` et `src/app/apple-icon.png` : icône navigateur et icône Apple.

## 5. Rendu et animations

### Accueil

`src/app/page.tsx` assemble `LaunchIntro`, `BlueprintHero`, `AboutSection`, `ReferenceScroll`, `VisitExperience` et `AutoScroll`.

`LaunchIntro` utilise `public/videos/home _videos.mp4`. La construction architecturale est rendue par une scène 3D et liée au scroll natif avec GSAP ScrollTrigger. `scrollPacing.ts` fournit des distances de parcours adaptées aux formats desktop et mobile.

Le bouton **Visite auto** est lancé manuellement. Un clic droit met le défilement en pause, un clic gauche le reprend, et un double clic droit quitte le mode automatique. Le contrôle est masqué pendant la lecture. Les préférences de mouvement réduit et la visibilité de la page sont prises en compte.

### Visite immersive

`src/features/visit/VisitExperience.tsx` orchestre les chapitres et le rendu 3D. Le visiteur peut parcourir les étapes au scroll, choisir une pièce ou activer la visite libre lorsque la scène 3D est prête. La visite libre utilise le glisser-déposer et les touches ZQSD/WASD/flèches. Des images de repli et une galerie statique sont prévues si WebGL n’est pas disponible.

### Chargements et navigation

`RouteTransitions` affiche le chargement d’entrée puis une progression lors des navigations internes. Les expériences 3D chargent leurs scènes côté client, ce qui évite de bloquer le rendu HTML initial.

## 6. Données et contenus

Les données du site sont déclarées dans `src/data/` et sont actuellement intégrées au code : il n’y a ni CMS ni base de données. Les listes de services, projets et terrains sont donc modifiées dans `src/data/content.ts`.

Les prix et disponibilités foncières sont indicatifs et doivent être confirmés par PANAF. Les textes de projets signalent également les statuts ou caractéristiques à vérifier. Avant publication, contrôler les droits d’utilisation des photos, les légendes, les informations commerciales, les mentions légales et les coordonnées.

La galerie utilise des médias prétraités dans `src/data/enhanced-media/`. L’endpoint `GET /api/panaf-media/[name]` convertit ces médias encodés en réponse image avec un cache long. Les éléments originaux ne sont activés que par `PANAF_SHOW_ORIGINALS=true` et doivent être approuvés avant utilisation.

## 7. Formulaire de contact et endpoints

### `POST /api/contact`

Le formulaire envoie du JSON à cet endpoint. Le serveur :

1. vérifie le type et la taille de la requête ;
2. valide les champs et le consentement avec `validateContact` ;
3. rejette le champ anti-spam masqué s’il est rempli ;
4. applique une limite de cinq demandes par fenêtre de dix minutes via Redis REST ;
5. envoie le message avec Resend.

Sans l’ensemble des paramètres de contact côté serveur, l’endpoint répond `503` et le formulaire indique que l’envoi est temporairement indisponible. Les liens téléphoniques et e-mail restent proposés sur la page.

### Configuration côté hébergeur

Aucun fichier `.env` n’est nécessaire pour lancer le site. Le modèle `.env.example` a été retiré. Si le formulaire doit envoyer des demandes, configure les variables suivantes dans l’environnement de l’hébergeur :

| Variable | Description |
| --- | --- |
| `CONTACT_ENABLED` | Doit valoir `true` pour activer l’envoi |
| `CONTACT_TO_EMAIL` | Adresse destinataire des demandes |
| `CONTACT_FROM_EMAIL` | Adresse expéditrice vérifiée auprès de Resend |
| `EMAIL_PROVIDER_API_KEY` | Clé serveur Resend |
| `RATE_LIMIT_URL` | URL HTTPS du service Redis REST |
| `RATE_LIMIT_TOKEN` | Jeton d’accès Redis REST |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Numéro au format `237XXXXXXXXX`, sans `+` ni espaces |
| `NEXT_PUBLIC_SITE_URL` | Domaine canonique HTTPS, utilisé par les métadonnées et le sitemap |
| `SITE_INDEXABLE` | Contrôle l’indexation, sous réserve de la condition d’environnement décrite ci-dessous |
| `PANAF_SHOW_ORIGINALS` | Active les originaux approuvés si la fonctionnalité est utilisée |

Ne jamais publier les clés Resend ou Redis, ni les préfixer par `NEXT_PUBLIC_`.

## 8. SEO et indexation

Les métadonnées de page sont produites par `pageMetadata`. `src/app/sitemap.ts` énumère l’accueil, les projets, les services, la galerie, les terrains et le contact si `NEXT_PUBLIC_SITE_URL` est défini.

`src/app/robots.ts` autorise l’indexation uniquement si `SITE_INDEXABLE=true`, `NEXT_PUBLIC_SITE_URL` est défini et `VERCEL_ENV` vaut `production`. Dans les autres cas, le site est déclaré noindex. **Cette condition est actuellement spécifique à Vercel** : elle doit être adaptée avant d’attendre l’indexation sur Cloudflare Workers.

## 9. Responsive et accessibilité

Les styles de chaque page résident dans `src/app/*.css`; `responsive.css` est chargé en dernier pour régler les layouts communs. Les règles gèrent notamment le repli de navigation sous 1100 px, l’empilement de formulaires et de projets sous 900 px, les adaptations mobiles sous 650 px, les téléphones étroits sous 390 px et les petits écrans paysage.

Le code prévoit des états de focus, des contrôles utilisables au toucher, le respect de `prefers-reduced-motion`, des textes descriptifs et des replis visuels lorsque WebGL n’est pas disponible. Les comportements doivent tout de même être validés dans un navigateur sur de vrais appareils et à différents niveaux de zoom avant livraison.

## 10. Installation et développement

Prérequis : Node.js 22 (le champ `engines` exclut Node 23 et supérieur) et npm 11.

```bash
npm ci
npm run dev
```

Le serveur de développement affiche son URL, habituellement `http://localhost:3000`.

### Commandes disponibles

```bash
npm run dev           # Développement
npm run build         # Build Next.js
npm run start         # Démarrage du build local
npm run lint          # ESLint
npm run typecheck     # TypeScript sans émission de fichiers
npm test              # Vitest
npm run test:coverage # Vitest avec rapport de couverture
npm run test:e2e      # Parcours Playwright
```

Pour les tests de navigateur, installer Chromium si nécessaire :

```bash
npx playwright install chromium
```

## 11. Déploiement

Le guide historique du dépôt est [`deployment.md`](deployment.md) et décrit un déploiement Vercel. Il faut configurer le domaine canonique, les paramètres du formulaire et l’indexation dans l’environnement de production. Garder le formulaire désactivé tant que Resend et Redis ne sont pas testés.

### État Cloudflare

Le dépôt local ne contient actuellement ni `wrangler.toml`/`wrangler.jsonc`, ni script de déploiement Cloudflare/OpenNext. Le message « Cloudflare could not create the Git repository » signifie que l’intégration n’a pas pu créer le dépôt ; un dépôt GitHub doit être créé ou sélectionné manuellement avant de rattacher Cloudflare.

Le nom npm du projet est `panaf` afin de correspondre au nom du Worker utilisé dans Cloudflare. Le binding OpenNext `WORKER_SELF_REFERENCE` doit viser exactement le nom configuré pour ce Worker ([guide OpenNext sur les bindings](https://opennext.js.org/cloudflare/get-started)). Si une ancienne configuration générée référence toujours `panaf-site`, la mettre à jour vers `panaf` ou régénérer la configuration avant le prochain déploiement.

Un autre journal de déploiement a signalé un média de 80,2 Mio (`Videos Agrimarket/12087892_3840_2160_25fps.mp4`) dans les assets générés. La limite Cloudflare indiquée pour un asset est de 25 Mio ([documentation Cloudflare](https://developers.cloudflare.com/workers/runtime-apis/bindings/assets/)). Ce fichier n’est pas présent dans la copie locale examinée : il faut le retrouver dans la branche ou l’environnement de build qui déclenche le déploiement, puis le compresser ou l’héberger séparément.

Avant une mise en production Cloudflare, prévoir aussi :

- configurer l’adaptateur Next.js compatible avec Cloudflare et son build ;
- remplacer la condition `VERCEL_ENV` utilisée par l’indexation ;
- adapter la détection de l’adresse IP pour la limitation de débit (le code lit actuellement `x-vercel-forwarded-for`) ;
- vérifier la compatibilité des fonctions Node utilisées par les endpoints ;
- confirmer la taille de tous les fichiers statiques générés.

## 12. Contrôles avant livraison

- Le SHA livré a passé build, lint, typecheck et les tests configurés dans CI.
- Chaque route et lien de navigation a été parcouru sur desktop et mobile.
- La mise en page a été vérifiée à petite largeur, en paysage, sur tablette, en grand écran et avec zoom navigateur.
- Le formulaire a été testé avec les services réels autorisés ; aucune fausse confirmation n’est affichée si l’envoi échoue.
- Les prix, disponibilités, statuts des projets, légendes, coordonnées et droits médias sont validés par PANAF.
- Les images et scènes conceptuelles sont clairement identifiées ; les pièces foncières privées et fichiers client non autorisés restent hors du dépôt public.
- Les mesures de performance et la fluidité 3D ont été contrôlées sur appareils physiques.

Les documents complémentaires de recette sont `acceptance.md`, `recette.md`, `quality.md`, `assets-audit.md` et `media-review.md` dans ce dossier.
