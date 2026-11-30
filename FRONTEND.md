# Front-end — Place

Ce document est la référence unique pour construire l'interface React. Le code se trouve dans `frontend/`, mais toutes les commandes ci-dessous se lancent depuis la racine du projet. Il n'est jamais nécessaire d'exécuter `cd frontend`.

## Principes produit confirmés

- Nom : START Réseau Chrétien.
- Marketplace / annuaire d'annonces pour professionnels et particuliers chrétiens.
- Compte particulier : gratuit.
- Compte professionnel : publication conditionnée à un abonnement actif.
- Abonnement pro prévu : 7 € / mois ou 84 € / an.
- Authentification : e-mail classique + Google.
- Un visiteur non connecté peut consulter toutes les pages publiques, les annonces publiées et les profils publics, mais il ne peut voir aucune coordonnée professionnelle : téléphone, adresse e-mail ou adresse postale de contact.
- Un particulier connecté peut consulter les annonces, commenter, signaler un contenu et enregistrer des favoris. Il ne peut ni souscrire un abonnement professionnel ni créer ou publier une annonce. Il voit les coordonnées d'un professionnel uniquement pendant la période où l'abonnement de ce professionnel est actif.
- Un professionnel disposant d'un abonnement actif peut créer et soumettre des annonces et consulter les coordonnées professionnelles. Sans abonnement actif, il conserve son profil et ses annonces déjà publiées, mais ne peut plus créer ou soumettre d'annonce.
- À l'expiration de l'abonnement d'un professionnel, son profil et ses annonces publiées restent lisibles, tandis que ses coordonnées sont masquées aux particuliers.
- Une annonce professionnelle ne peut être publiée qu’après souscription à un abonnement actif et validation du compte / statut pro.
- Carte France–Suisse dans le catalogue : recherche par pays, puis par département français ou canton suisse. Les cinq départements français d’outre-mer sont inclus.
- Paiement prévu avec Stripe, avec un mode de paiement Google Pay et un mode classique lorsque disponible.
- Identité visuelle : Manrope, #22221E, #F4EFE5, #C7A45D.

## 1. Objectif du front-end

Créer une marketplace (site d'annonces) locale, rapide, accessible, dynamique, moderne, animée, professionnelle et responsive, qui permet à un visiteur de :

1. rechercher une annonce ;
2. filtrer et trier les résultats avec une URL partageable ;
3. consulter une fiche annonce et un profil professionnel ;
4. créer un compte professionnel ; les professionnels peuvent y accéder pour déposer une annonce après avoir souscrit un abonnement de 7 € par mois ou 84 € par an ;
5. créer un compte particulier gratuit, qui permet au client de laisser des commentaires, enregistrer des favoris et prendre contact selon les règles du site, sans avoir le droit de publier une annonce ;
6. consulter l'ensemble des annonces ; après création d'un compte particulier gratuit, voir les coordonnées des professionnels dont l'abonnement est actif, signaler un problème et laisser un commentaire ;
7. enregistrer des favoris ;
8. signaler un contenu ;
9. utiliser un tableau de bord professionnel ou particulier selon son rôle, ainsi qu'un tableau de bord de modération, tout en conservant l'historique de ses interactions sur le site ;
10. choisir entre la création d'un compte pro ou particulier via Google ou via un identifiant classique avec n'importe quelle adresse e-mail.

## 2. Les pages

- Le nom du site est Start Réseau Chrétien. Le site s'inspire d'un thème WordPress que l'on peut consulter ici : https://wpdirectorykit.com/theme_preview/classified-ads-directory
- J'ai déjà un logo.
- Police : Sora.
- Couleurs : #22221E, #F4EFE5, #C7A45D.

1. Accueil :
   - titre : Start Réseau Chrétien ;
   - description : mettre une proposition correspondant à un site d'association chrétienne qui accueille des professionnels chrétiens et des particuliers chrétiens pour travailler pour le Royaume de Dieu ;
   - carte interactive des départements métropolitains avec une barre de recherche ; les utilisateurs peuvent cliquer sur un département pour lancer une recherche ; cela redirige vers la page d'annonces avec la recherche et le département transmis dans l'URL ; le catalogue Leaflet prend ensuite en charge les cinq DROM et la Suisse ;
   - section secondaire avec une galerie de 5 cartes d'annonces, avec un bouton "Voir plus" ; ces annonces doivent être triées du plus récent au plus ancien.

2. Page de recherche d'annonces :
   - si l'utilisateur n'est pas authentifié, proposer un bouton pour l'inviter à créer un compte ;
   - en haut, une carte géographique France–Suisse affichant la présence des annonces selon le pays et la subdivision choisis par le client ;
   - une barre de recherche d'annonces ;
   - filtres et tri des annonces, avec choix France/Suisse puis département/canton ;
   - cliquer sur une annonce ouvre le profil du professionnel ;
   - sous-page d'abonnement pour expliquer les deux options professionnelles : 7 € par mois et 84 € par an. Les options classiques permettent de créer des annonces, etc.

3. Page de détail d'une annonce avec un bouton permettant de revenir à la page de recherche.

4. Page À propos : laisser créer un style moderne, puis ajouter le texte et une vidéo YouTube pour expliquer la vision.

5. Page de dons : créer une page dédiée pour recevoir des dons, avec un bouton conservé dans le header.
   - interface actuelle : don ponctuel ou mensuel, montant suggéré ou personnalisé, coordonnées du donateur, carte bancaire ou Google Pay et récapitulatif ;
   - aucun débit réel tant que Stripe et les webhooks serveur ne sont pas connectés ;
   - sur tablette et mobile, le formulaire passe en une colonne et les champs conservent des zones tactiles accessibles.

6. Page de contact : classique.

## 3. Stack retenue

- React 19 + TypeScript strict ;
- Vite pour le développement et le build ;
- React Router pour les routes ;
- TanStack Query pour les données serveur et le cache ;
- React Hook Form + Zod pour les formulaires et leur validation ;
- Supabase JS pour Auth, PostgreSQL, Storage et les appels RPC ;
- Zustand uniquement pour un futur état d'interface réellement global ;
- Vitest + Testing Library pour le TDD ;
- CSS en Tailwind centralisé au départ, avec variables et composants visuels cohérents.

### Tailwind CSS

Tailwind CSS 4 est installé avec son plugin Vite officiel dans `frontend/`.
L'import global et les tokens de l'identité START se trouvent dans
`frontend/src/index.css` :

font-sans Montserrat
font-hero Montserrat
font-script MonteCarlo

- `start-ink` : `#22221E` ;
- `start-cream` : `#F4EFE5` ;
- `start-gold` : `#C7A45D`.
- `network-blue` : `#4DA3FF`, information et découverte ;
- `network-yellow` : `#FFB33D`, opportunité et professionnel ;
- `network-red` : `#FF4D4F`, événement et attention.

Les accents réseau sont utilisés régulièrement sur de petits éléments fonctionnels, jamais comme grands fonds ni à la place du doré principal.

### Signature de fond officielle

La signature principale du site est le réseau sombre aux connexions dorées servi depuis `public/images/backgrounds/contact-network.jpg`. La classe globale `discreet-network-background` applique cet asset optimisé avec un voile très dense : le motif doit être ressenti comme une texture et non lu comme une illustration. Le centre reste visuellement calme, les connexions apparaissent surtout sur les bords et les contenus reposent sur des surfaces suffisamment contrastées.

Le voile varie de 72 % à 82 % en mode sombre et de 66 % à 78 % en mode clair. Le fond reste fixe sur les grands écrans pour les pages longues et repasse en défilement normal sous `640px`. Ne pas ajouter simultanément un grand motif `BrandPattern` sur une page utilisant cette signature.

Cette signature est actuellement active sur Contact, Abonnement, Vision et sur la section Catégories de l’accueil. Les autres sections de l’accueil n’utilisent plus d’ancien motif décoratif. Elle devient le principe recommandé pour les futures pages institutionnelles. Les pages fonctionnelles denses conservent leur fond anthracite simple, sauf validation visuelle spécifique. L’asset bitmap devra être optimisé avant la production.

Les titres des pages éditoriales Contact, Vision, Abonnement et Dons sont directement posés sur leur fond de page. Leur en-tête ne doit pas prendre la forme d’une carte : aucun arrière-plan autonome, aucune bordure, aucun arrondi et aucune ombre. Leur hiérarchie commune repose sur la ligne dorée, les trois points réseau, le surtitre, le titre et le texte d’introduction.

Le thème global accepte `dark` et `light`. Le sombre est le défaut, tandis que le choix utilisateur est stocké avec la clé `start-theme`. `src/lib/theme.ts` initialise `html[data-theme]` avant le montage de React. Le bouton de bascule se trouve en haut à droite de la Hero : texte et icône sur desktop/tablette, icône accessible de 44 px minimum sous 640 px. Le mode clair adapte les pages, cartes, champs, navigation et footer ; sa Hero utilise un anthracite plus clair, tandis que `START Network Cycle` conserve son fond sombre identitaire. Les signatures `BrandPattern` sont fortement atténuées, particulièrement sur mobile.

Exemples : `bg-start-ink`, `text-start-cream`, `border-start-gold` et
`font-script`. Les composants de l'interface utilisent directement les classes
utilitaires Tailwind. `App.css` est conservé temporairement comme archive de la
maquette précédente, mais il n'est plus chargé par l'application.

### Responsive de l'accueil et du dépôt d'annonce

La Hero de l'accueil utilise les classes `.home-hero-*` définies dans
`src/index.css`. La composition reste en deux colonnes sur grand écran, se
recompose en une colonne sous `1024px`, puis réduit progressivement les espaces,
la taille de marque et les boutons sous `640px` et `420px`. Les contrôles restent
centrés et le bouton principal conserve une zone tactile d'au moins 56px.

Valeurs de l'interface actuellement validées :

- le logo de navigation desktop mesure `205px` de large au maximum ; les liens principaux utilisent `14px` et les déclencheurs de catégories `12px` ;
- tous les `h1` et `h2` de page et de section utilisent `30px` avec un interligne de `1.15` ;
- à partir de `70rem`, la Hero conserve une hauteur minimale de `650px`, le logo START est limité à `360px`, le message principal est limité à `480px` et la carte France–Suisse à `600px` ;
- entre `1024px` et `70rem`, la Hero passe en une colonne avec une marque limitée à `320px` et un texte principal limité à `420px` ; à `640px`, la marque passe à `270px`, le message à `280px` et les CTA s'empilent ; à `420px`, la marque est limitée à `245px` et le message à `250px`.

La section « Parcourir les catégories » conserve son carrousel de cartes
superposées sur desktop/tablette. Sous `860px`, la composition devient plus
resserrée avec la carte active à `54%` et la pile positionnée à `50%` ; sous
`640px`, la carte active conserve `54%` et les cartes secondaires occupent la
hauteur disponible à partir de `50%`. Les onglets
passent de six colonnes à trois et les textes restent lisibles sans débordement.
Le titre de la carte active (`h3`) est fixé à `26px` (`line-height: 1.15`) et
passe à `24px` sur mobile. Les libellés des cartes secondaires conservent leur
taille compacte afin de préserver la visibilité de toute la pile.

Sur les écrans d'au moins `861px`, la scène des catégories utilise une hauteur
fluide de `290px` à `360px`. La carte active occupe `42%` de la largeur, est
décalée de `12px` à `24px` vers la gauche et sa surface interne utilise une
bordure de `0.6px`. La pile secondaire commence à `40%` de la scène, avec des
cartes de `86px` à `122px` et un chevauchement réduit de `6px` à `10px` ;
chaque bordure dorée utilise également `0.6px`.

Les onglets desktop reprennent la même empreinte visuelle que la scène : leur
conteneur fait `90.3%` de la largeur disponible, avec une première colonne de
`46.5%` pour l'onglet actif puis cinq colonnes égales. Les libellés restent
ainsi centrés sous leurs cartes correspondantes, y compris « Véhicules ».

Entre `641px` et `860px`, la scène fait `300px` à `360px`, la carte active
utilise `54%` de la largeur et la pile commence à `50%`, avec des cartes de
`78px` à `100px`. Sous `640px`, la scène est limitée à `300px`, la carte active
reste à `54%` et la pile occupe la hauteur disponible à partir de `50%`, avec
des cartes de `30px` à `40px`. Les onglets passent à trois colonnes. Ces règles
évitent que la première carte masque la suivante tout en conservant la
composition en couches.

Les champs `select` du formulaire d'annonce utilisent une flèche cohérente avec
le thème START et un retrait droit confortable (`3.5rem`). La règle est adaptée
au thème clair et désactivée pour les listes multiples. Toute nouvelle règle
responsive doit être vérifiée à 320px, 390px, 768px, 1024px et 1440px.

## 4. Commandes depuis la racine

### Composant d’accueil — START Network Cycle

La page d’accueil affiche `StartNetworkCycle` immédiatement après les catégories. Ce composant interactif présente successivement : Réduction d’impôt 60 %, Professionnels, Particuliers, Développement & maintenance, Humanitaire & Mission et Formation & Conférences. Les contenus sont centralisés dans `networkSteps` afin de pouvoir les modifier sans dupliquer le rendu.

La définition apparaît seulement à l’entrée dans le viewport. L’animation présente les six étapes une seule fois puis s’arrête ; elle s’interrompt également lorsque l’onglet est caché et respecte `prefers-reduced-motion`. Le diagramme est centré, les six titres utilisent une taille uniforme et la définition active apparaît près de son icône sur desktop/tablette. Sur mobile, le diagramme reste compact et la définition passe sous celui-ci. La connexion active est signalée par une flèche pleine plus visible. Les boutons permettent un accès direct au clavier, au clic ou au tap. « L’argent du Royaume » reste la conclusion du composant et ne compte pas parmi les six étapes.

```bash
cd frontend
npm install
npm run dev
npm run test:run
npm run typecheck
npm run lint
npm run build
npm run bundle:check
npm run test:e2e
```

Le serveur front-end utilise `http://127.0.0.1:5173`.

## 5. Configuration locale

Copier `frontend/.env.example` vers `frontend/.env.local`, puis renseigner les valeurs retournées par `npx supabase status --workdir backend` :

```dotenv
VITE_SUPABASE_URL=http://127.0.0.1:54321
VITE_SUPABASE_PUBLISHABLE_KEY=replace-with-local-publishable-key
VITE_DATA_SOURCE=supabase
VITE_CONTACT_ENDPOINT=
```

La clé `service_role` ne doit jamais être mise dans le front-end.

`VITE_DATA_SOURCE=static` conserve les données de démonstration pendant la migration. Le mode `supabase` active les services React Query pour les catégories, le feed et le détail. Il ne faut activer ce mode qu'après avoir appliqué les migrations et régénéré `frontend/src/lib/supabase/database.types.ts`.

`VITE_CONTACT_ENDPOINT` peut pointer vers une fonction serveur ou un service de
formulaire acceptant les requêtes JSON. Le formulaire envoie `name`, `email`,
`phone`, `message`, `website` (champ anti-spam), `_subject` et `source`. Sans cette
variable, FormSubmit est utilisé pour transmettre les demandes à
`contact@startreseauchretien.com`. Lors du premier envoi, FormSubmit demande de
confirmer cette adresse avant de distribuer les messages suivants.

## 6. Organisation des fichiers

```text
frontend/
├── src/
│   ├── app/                 # routeur, layout, providers
│   ├── components/          # composants UI réellement partagés
│   ├── features/            # code organisé par domaine métier
│   │   ├── auth/
│   │   ├── listings/
│   │   ├── categories/
│   │   ├── favorites/
│   │   ├── profiles/
│   │   ├── reports/
│   │   ├── reviews/
│   │   ├── subscriptions/
│   │   └── admin/
│   ├── lib/                 # client Supabase et utilitaires
│   ├── pages/               # pages déclarées par App.tsx
│   ├── test/                # setup et fixtures de test
│   └── index.css            # styles globaux et tokens Tailwind
├── .env.example
├── package.json
└── vite.config.ts
```

Une feature suit la même forme :

```text
features/listings/
├── api/                     # lectures et mutations Supabase
├── components/              # composants propres aux annonces
├── model/                   # types, schémas Zod, règles pures
├── pages/                   # assemblage des écrans
└── hooks/                   # hooks réutilisés dans la feature
```

## 7. Responsabilité des états

### TanStack Query

Utiliser TanStack Query pour les annonces, catégories, profils, favoris, signalements et statistiques. Les clés doivent être stables et structurées :

```ts
["listings", filters][("listing", listingId)][("seller", sellerId)][
  ("favorites", userId)
];
```

Après une mutation, invalider uniquement les données touchées. Ne pas déclencher de rafraîchissement global.

### URL

La recherche publique appartient à l'URL :

```text
/annonces?q=velo&category=velos&city=toulon&minPrice=100&sort=price_asc
```

Cela garantit le partage, le retour navigateur, le cache et une future stratégie SEO.

### Zustand

Réserver Zustand à l'état d'interface non persistant : ouverture d'une sidebar, mode grille / liste, étape courante d'un formulaire ou brouillon local. Les données Supabase ne doivent pas y être dupliquées.

## 8. Routes V1

| Route                 | Accès            | But                             |
| --------------------- | ---------------- | ------------------------------- |
| `/`                   | public           | accueil et recherche principale |
| `/annonces`           | public           | catalogue, filtres et tri       |
| `/annonce/:slug`      | public           | fiche annonce                   |
| `/categories`         | public           | toutes les catégories           |
| `/professionnel/:username` | membre connecté | profil professionnel protégé |
| `/connexion`          | public           | connexion                       |
| `/inscription`        | public           | création de compte              |
| `/publier`            | authentifié      | formulaire multi-étapes         |
| `/espace/particulier/*` | particulier    | tableau de bord, favoris et avis  |
| `/espace/professionnel/*` | professionnel | profil, annonces, favoris, avis et abonnement |
| `/admin`              | modérateur/admin | modération                      |
| `/abonnement`         | professionnel    | choix de l'abonnement pro       |
| `/mentions-legales`   | public           | informations légales du site    |
| `/confidentialite`    | public           | politique de confidentialité    |
| `/conditions-utilisation` | public       | règles d’utilisation et modération |
| `/conditions-abonnement` | public        | conditions des formules pro     |
| `/cookies`            | public           | politique relative aux traceurs |
| `/signaler-un-contenu` | public          | signalement légal et modération |

Le footer expose directement toutes les pages juridiques. Le formulaire public de contact/signalement utilise les endpoints documentés dans `.env.example`, tandis que le signalement d’une annonce authentifiée est persisté dans Supabase. Les documents devront être relus lors de l’ajout d’e-mails transactionnels ou d’un outil de mesure.

Les routes inconnues affichent une page 404 applicative et passent en `noindex,nofollow`. La protection de `/admin` et des espaces personnels dépend du profil Supabase, pas du bouton utilisé pour ouvrir la connexion.

La page `/abonnement` utilise Stripe Checkout côté serveur, le portail client et la confirmation par webhook. Les secrets restent dans les Edge Functions ; le navigateur ne reçoit jamais la clé secrète Stripe.

### Catégories V1

`frontend/src/data/categories.ts` est la source unique des quatorze catégories. Chaque entrée possède au minimum `id`, `slug`, `label` et `subcategories`. Les composants de navigation, recherche, filtre, dépôt et pages de catégories doivent importer cette configuration au lieu de reconstruire leurs propres listes.

Slugs principaux : `vehicules`, `immobilier`, `emploi`, `services`, `maison-jardin`, `mode-accessoires`, `multimedia`, `loisirs`, `animaux`, `materiel-professionnel`, `commerce-entreprise`, `agriculture`, `btp-industrie` et `autres-annonces`.

La navigation courte privilégie : Véhicules, Immobilier, Emploi, Services, Maison & Jardin, Multimédia, Loisirs, Matériel Pro et Commerce, avec un accès distinct à « Toutes les catégories ». Les catégories professionnelles prioritaires sont Services, Matériel professionnel, Commerce & Entreprise, Agriculture et BTP & Industrie.

Les URLs de filtre utilisent `/annonces?category=<slug>`. Les futures pages SEO pourront reprendre les mêmes slugs, par exemple `/vehicules`, `/services`, `/materiel-professionnel`, `/commerce-entreprise` et `/btp-industrie`.

Les filtres géographiques utilisent `/annonces?country=<pays>&department=<subdivision>`. Les pays disponibles sont actuellement `France` et `Suisse`. La France propose ses 101 départements, dont les cinq DROM ; la Suisse propose ses 26 cantons. Changer de pays réinitialise la subdivision sélectionnée. Les annonces existantes sans valeur `country` explicite sont considérées françaises pendant la phase de maquette.

### Coordonnées professionnelles et site internet

Le profil professionnel peut enregistrer un `websiteUrl` HTTPS facultatif dans
`profile_contacts`. Le champ est disponible dans les paramètres du profil, dans
le formulaire de dépôt et dans l'édition d'une annonce. Les fiches publiques
affichent l'adresse complète (adresse, ville et département) ainsi que le lien
du site lorsqu'il est renseigné. En l'absence de valeur explicite, un domaine
professionnel présent dans l'e-mail est proposé comme lien de secours ; les
fournisseurs publics (Gmail, Outlook, Yahoo, iCloud, Proton, etc.) ne sont pas
convertis automatiquement.

La migration Supabase correspondante est
`backend/supabase/migrations/202611290001_add_professional_website.sql`. Elle
ajoute la colonne et met à jour les RPC de profil et de détail d'annonce. Le
front conserve une compatibilité temporaire avec les environnements où la
migration n'a pas encore été appliquée.

## 9. Ordre de réalisation TDD

Chaque tranche suit strictement : test rouge → code minimal correct → test vert → nettoyage → build.

### Tranche F1 — catalogue

- [x] validation des filtres URL ;
- [x] carte d'annonce accessible ;
- [x] catalogue responsive ;
- [x] tri et recherche ;
- [x] pagination avec conservation des filtres ;
- [x] état favori relié à Supabase, mise à jour optimiste ciblée, rollback et retour de connexion explicite.

Critères de fin : URL partageable, aucune erreur TypeScript, navigation clavier, états chargement / vide / erreur visibles.

### Tranche F2 — fiche annonce

Écrire d'abord les tests couvrant : chargement par slug, annonce absente, galerie clavier / tactile, prix absent, champs dynamiques et informations vendeur.

Critères de fin : aucune donnée privée exposée, galerie responsive, bouton contact clair, signalement authentifié.

### Tranche F3 — authentification et profil

Écrire d'abord les tests couvrant : validation e-mail / mot de passe, erreur Supabase lisible, redirection après connexion et session expirée.

Critères de fin : aucun secret client, erreurs non techniques, déconnexion fiable, routes privées protégées.

### Tranche F4 — dépôt d'annonce

Étapes : catégorie, informations, champs dynamiques, images, localisation, prévisualisation, envoi en modération.

Écrire d'abord les tests des schémas Zod, puis des changements d'étape, enfin de la mutation. Le brouillon local ne doit jamais être confondu avec une annonce enregistrée côté serveur.

### Tranche F5 — dashboard et modération

Tester les permissions visibles, mais ne jamais compter sur l'interface comme sécurité : les décisions définitives restent dans les politiques RLS du back-end.

## 10. Règles de qualité

- TypeScript `strict` reste activé ;
- aucun `any` implicite ;
- aucun appel Supabase directement dans un composant visuel ;
- aucune donnée serveur dupliquée dans Zustand ;
- chaque formulaire possède un schéma Zod ;
- chaque bouton icône possède un nom accessible ;
- tous les états asynchrones ont un état de chargement, de succès, de vide et d'erreur ;
- mobile testé à 320 px minimum ;
- animations désactivables avec `prefers-reduced-motion` ;
- aucun placeholder silencieux dans un parcours critique.

## 11. Définition de « terminé »

Une tranche front-end est terminée uniquement quand :

1. les tests métier et composants passent ;
2. le typecheck passe ;
3. le lint passe sans avertissement ;
4. le build de production passe ;
5. le parcours clavier est utilisable ;
6. les états erreur et vide ont été vérifiés ;
7. le contrat back-end utilisé est documenté dans `BACKEND.md`.

## 12. Paiement par Stripe

- mettre en place le fonctionnement par Stripe ;
- proposer un mode de paiement Google Pay comme option.

## 13. Cartes de localisation France–Suisse

- souhaité : une carte géographique sur la page d'accueil pour que les clients puissent rechercher des annonces ;
- les clients doivent pouvoir cliquer sur la carte, département par département, pour lancer une recherche.
- dans le catalogue, le calque français couvre les 96 départements métropolitains et les cinq DROM avec le contour doré START ;
- le contour suisse utilise le bleu réseau et un remplissage bleu discret ;
- sélectionner la Suisse recentre la carte sur son territoire ;
- les données de localisation sont centralisées dans `src/data/departments.ts`, `franceDepartments.geojson`, `overseasDepartments.geojson` et `switzerland.geojson`.

## 14. Système d'animation actuel

La révélation des titres et paragraphes au scroll est gérée globalement dans `src/components/Layout.tsx`. Le layout sélectionne les éléments `h1`, `h2`, `h3` et `p`, puis un `IntersectionObserver` ajoute `is-visible` lors de leur entrée dans le viewport.

```text
durée principale       950ms
délai progressif       70ms, limité à cinq niveaux
déplacement desktop    22px
déplacement mobile     14px
durée mobile           720ms
seuil d'observation    8%
marge basse            -8%
```

Les styles sont centralisés dans `src/index.css`. Sur mobile, le flou est supprimé et le déplacement est raccourci. Avec `prefers-reduced-motion: reduce`, les contenus sont immédiatement visibles sans animation.

Règles opérationnelles :

- ne pas dupliquer l'observateur dans chaque page ;
- ne pas appliquer ce système aux boutons, champs ou contrôles indispensables ;
- conserver une seule exécution par élément ;
- garantir l'affichage si `IntersectionObserver` est indisponible ;
- tester à 320 px, 390 px, 768 px et sur grand écran.

## 15. Responsive du catalogue et des fiches

- `ListingsMap.tsx` utilise une hauteur fluide de `520px` à `720px` et passe à `430px` sous `640px` ;
- la barre de recherche passe de cinq à deux puis une colonne ;
- les filtres restent synchronisés avec l'URL à toutes les tailles ;
- la fiche annonce empile le contenu et le profil sous `1024px` ;
- les CTA d'inscription, de contact et d'évaluation prennent toute la largeur sur mobile ;
- `ListingReviews.tsx` autorise le retour à la ligne des étoiles et réduit leur taille sur mobile ;
- contrôler en priorité 320px, 390px, 768px, 1024px et 1440px.

## 16. Espaces de comptes et authentification

Routes disponibles :

- `/connexion` et `/inscription` : accès et choix particulier/professionnel ;
- `/espace/particulier` : favoris, contacts et avis ;
- `/espace/professionnel` : profil, annonces, favoris, avis et abonnement ;
- `/abonnement` : choix mensuel à 7 € ou annuel à 84 €, récapitulatif et moyens de paiement ;
- `/admin` : supervision des utilisateurs, annonces, commentaires, signalements et abonnements.

En mode `supabase`, la session Supabase est l'unique source de vérité. Le profil courant est chargé par React Query, les espaces particulier/professionnel vérifient le type de compte et `/admin` exige le rôle `moderator` ou `admin`. `/publier` et `/abonnement` exigent un compte professionnel. Les politiques RLS restent la protection définitive des données.

Le type de compte est aussi contrôlé côté base : aucun abonnement ne peut être rattaché à un particulier et aucune annonce ne peut être créée par celui-ci. La fin d'un abonnement ne retire pas automatiquement le profil ou les annonces publiées du catalogue. Elle masque les coordonnées du professionnel aux particuliers, y compris dans le RPC de détail d'annonce.

Un compte suspendu conserve uniquement la visibilité publique de son profil et de ses annonces déjà publiées. Il ne peut plus consulter les coordonnées privées, commenter, créer ou soumettre une annonce. Les administrateurs peuvent consulter les coordonnées protégées et masquer les commentaires dans le cadre de la modération.

En mode `static`, les gardes laissent volontairement passer les maquettes pour conserver les parcours de démonstration. Ce mode ne doit jamais être utilisé comme preuve d'autorisation en production.

La page `/abonnement` ouvre Stripe Checkout, puis le webhook met à jour la source de vérité `subscriptions`. Le portail client gère ensuite paiement et résiliation.
