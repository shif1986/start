# Guide frontend — START Réseau Chrétien

Ce guide permet de reprendre le frontend dans son état actuel sans supposer que les fonctionnalités futures sont déjà installées.

## 1. Périmètre et démarrage

Le frontend fonctionne avec Supabase en environnement connecté et conserve un mode statique uniquement pour les démonstrations locales.

Prérequis : Node.js 22 ou plus récent, npm et Git.

```bash
cd frontend
npm install
npm run dev
```

Contrôles disponibles :

```bash
npm run lint
npm run build
npm run preview
```

`frontend/package-lock.json` est le lockfile utilisé par les commandes npm documentées.

## 2. Dépendances actuelles

| Dépendance              | Usage                  |
| ----------------------- | ---------------------- |
| React 19                | interface              |
| TypeScript              | typage strict          |
| Vite 8                  | développement et build |
| React Router DOM 7      | navigation et URL      |
| Tailwind CSS 4          | styles des composants  |
| Leaflet / React Leaflet | carte d'une annonce    |
| Oxlint                  | lint                   |
| Supabase JS             | Auth, PostgreSQL et Storage |
| TanStack React Query    | état serveur, cache et pagination |
| Zod                     | validation de configuration |
| Vitest / Testing Library | tests unitaires et d'intégration |

React Hook Form et Zod sont utilisés pour les formulaires métier. Zustand et shadcn/ui ne sont pas installés et ne doivent être ajoutés que si une tranche fonctionnelle le justifie.

## 3. Identité visuelle et Design System

`GUIDE_FRONTEND.md` est la source de vérité pour l'identité et les règles visuelles. `FRONTEND.md` traduit ces règles en consignes opérationnelles et décrit l'état réel du code. En cas d'écart entre les deux documents sur une décision graphique, ce guide prévaut.

START n'est pas un site e-commerce. C'est une plateforme professionnelle d'annonces, de services, d'emploi, d'immobilier, d'événements, d'entraide et de mise en relation au sein d'un réseau chrétien. Toute interface doit d'abord évoquer le réseau professionnel, la confiance, la communauté et le sérieux institutionnel. Les informations utiles passent avant les grandes photographies décoratives.

La direction générale est sombre, contemporaine, élégante et chaleureuse, sans codes luxueux ni présentation de catalogue marchand. L'identité principale repose sur l'anthracite, le blanc cassé et le doré START. Le bleu, l'orange/jaune et le rouge du symbole sont uniquement des accents secondaires.

### 3.1 Tokens actuels et cible

Le plugin `@tailwindcss/vite` est activé dans `vite.config.ts` et Tailwind est importé dans `src/index.css`.

```text
font-sans       Montserrat
font-hero       Montserrat
font-script     MonteCarlo
start-ink       #22221E
start-cream     #F4EFE5
start-gold      #C7A45D
```

Ces tokens décrivent l'implémentation actuelle et restent utilisables tant qu'une migration dédiée n'a pas été validée. La direction cible du doré principal est `#D4AF37`. Son remplacement dans le code devra être étudié séparément afin de ne pas modifier involontairement la Hero validée.

Accents fonctionnels implémentés :

```text
network-blue    #4DA3FF   information, nouveauté, découverte
network-yellow  #FFB33D   opportunité, mise en avant, professionnel
network-red     #FF4D4F   événement, urgence, expiration, attention
```

Ces couleurs sont réservées aux petits badges, points, traits, icônes, états et détails du motif. Elles ne remplacent jamais le doré comme couleur principale d'interaction et ne doivent pas colorer de grandes surfaces.

Utilisation sémantique : `network-blue` signale l'information, les résultats, la découverte et les confirmations neutres ; `network-yellow` met en avant les opportunités, formules et éléments professionnels ; `network-red` attire l'attention sur les événements, états sensibles, favoris actifs et actions de réinitialisation. Leur présence doit être régulière mais sélective : une section peut n'en utiliser qu'une, et les grandes surfaces restent anthracite, crème ou dorées.

### 3.2 Familles de fonds

- **Dark Base** — fond standard des pages fonctionnelles, de `#0B0D10` à `#121418` : résultats, recherche, profils, formulaires, listes et contenu principal.
- **Surface Card** — surface légèrement plus claire, généralement `#121418` ou `#17191E`, avec bordure discrète : cartes, filtres, panneaux et informations secondaires.
- **Gold Glow** — lumière dorée diffuse sur fond sombre, limitée aux sections stratégiques : vision, mission, présentation, mise en avant, rejoindre le réseau et CTA institutionnels. Ne jamais employer une grande surface dorée pleine.
- **Discreet Network Signature** — fond identitaire principal utilisant l’image de réseau sombre et dorée START, toujours fortement voilée : pages institutionnelles, présentation du réseau, abonnement et contact.
- **Network Pattern vectoriel** — variante secondaire avec `BrandPattern`, réservée aux petits encarts, statistiques, transitions, CTA et footer lorsqu’un fond bitmap complet serait excessif.

Alterner subtilement ces familles pour rythmer une page sans créer plusieurs univers graphiques. Éviter une succession de sections ayant exactement le même noir.

Exemple de Gold Glow :

```css
background:
  radial-gradient(circle at 15% 30%, rgba(212, 175, 55, 0.1), transparent 35%),
  linear-gradient(120deg, #171712 0%, #101217 45%, #090c12 100%);
```

### 3.3 Signature réseau START

Le fond partagé des pages repose sur une base anthracite uniforme et le motif orbital discret de « Parcourir les catégories ». La prop `categoriesMotifOverlay` de `ThemedPage` ajoute deux orbites fines et des halos très faibles dans les angles, sans remplacer la couleur de fond.

- le centre reste calme pour accueillir le contenu ;
- les lignes et halos restent nettement secondaires par rapport aux titres, champs et CTA ;
- les pages fonctionnelles utilisent la même base sombre pour conserver une continuité visuelle ;
- ne pas réintroduire l’ancien fond bitmap `contact-network.jpg` ni superposer un grand `BrandPattern` ;
- ne jamais colorer tout le réseau ni en faire la décoration dominante.

La classe est actuellement utilisée sur Contact, Abonnement, Vision et sur la section Catégories de l’accueil. Les autres sections de l’accueil n’emploient plus de motif décoratif en arrière-plan. Les nouvelles pages institutionnelles peuvent réutiliser la signature, mais les pages fonctionnelles denses — catalogue, tableaux de bord, authentification et formulaires métier — conservent par défaut `Dark Base`. Toute généralisation supplémentaire doit être évaluée page par page. L’image source doit être optimisée avant la mise en production sans dégrader ses dégradés sombres.

### 3.4 Typographie, interactions et surfaces

Les composants utilisent les utilitaires Tailwind. `App.css` n'est plus chargé.

Principes conservés : lueur dorée subtile, header sans contour coloré et bordures de boutons fines. Montserrat est la police principale du frontend et de la Hero. Le doré est réservé aux CTA principaux, liens importants, bordures actives, petits titres, séparateurs, états sélectionnés et icônes importantes.

Les en-têtes de pages éditoriales suivent le modèle de Contact : titre directement posé sur le fond de page, centré dans une largeur maximale de `3xl`, sans carte, fond propre, bordure, arrondi ni ombre. Une ligne dorée, les trois points réseau, le surtitre, le titre et son introduction assurent seuls la hiérarchie. Les cartes de contenu commencent après un espacement fluide distinct.

#### Titres du carrousel « Parcourir les catégories »

Le titre de la carte active est volontairement aligné sur la hiérarchie
générale des sections : `26px` (`24px` sur mobile), `font-weight: 750`,
`line-height: 1.15` et `letter-spacing: -0.03em`. Cette valeur ne doit pas
être remplacée par une échelle fluide plus grande sur desktop ou mobile. Les libellés des cartes
secondaires restent compacts afin de laisser visibles les cartes superposées.

Règles responsive et valeurs de composition :

| Écran | Carte active | Cartes secondaires | Autres règles |
| --- | --- | --- | --- |
| `≥ 861px` | `42%` de largeur, décalage gauche de `12px` à `24px` | scène de `290px` à `360px`, cartes de `86px` à `122px`, chevauchement de `6px` à `10px` | bordures dorées de `0.6px`, pile à `40%` |
| `641–860px` | largeur disponible, scène de `280px` à `360px` | rangée horizontale défilable d'environ `112px` | composition en flux pour tablette |
| `≤ 640px` | largeur disponible, scène de `252px` puis `236px` sous `420px` | rangée horizontale de `92px` puis `84px` | onglets horizontaux défilables |

À partir de `861px`, la galerie est centrée dans une scène de `82%` de largeur. Les onglets occupent
cette scène avec une première colonne de `46.5%`, puis cinq colonnes égales.
Cette grille maintient chaque libellé centré sous sa carte, notamment le
dernier onglet « Véhicules ».

La navigation desktop utilise `14px` pour les liens principaux, `12px` pour
les catégories et un logo limité à `205px`. Les titres `h1` et `h2` de page et
de section suivent la même base de `30px`. La Hero desktop conserve une hauteur
minimale de `650px`, un logo de `360px` et une carte de `600px` ; sous `1024px`,
la marque passe à `320px` et le message à `420px`, puis à `270px`/`280px` sous
`640px` et `245px`/`250px` sous `420px`. Les CTA s'empilent sous `640px`. Toute
modification de ces valeurs doit être vérifiée aux breakpoints `320px`, `390px`,
`640px`, `768px`, `861px`, `1024px` et `1440px`.

### 3.5 Hero protégée

La Hero actuelle est réalisée et validée. Ne pas la redessiner dans la migration du Design System. Toute harmonisation future de variables communes doit être isolée, vérifiée à chaque breakpoint et ne pas altérer son rendu.

### 3.6 Modes sombre et clair

Le site propose deux modes globaux. Le mode sombre historique reste le mode par défaut. Le choix est conservé dans `localStorage` sous la clé `start-theme` et appliqué sur `html[data-theme]` avant le rendu React afin d’éviter un flash de couleur pendant le chargement.

Le bouton `ThemeToggle` est placé en haut à droite de la Hero de l’accueil. Il utilise un vrai bouton, un nom accessible qui décrit l’action suivante et une zone tactile minimale de 44 px. Sur desktop et tablette, il affiche l’icône et le libellé « Clair » ou « Sombre ». Sous 640 px, seul le pictogramme reste visible afin de ne pas recouvrir le contenu ; le nom accessible est conservé.

Le mode clair repose sur des fonds ivoire, des surfaces blanc cassé, du texte anthracite et les accents dorés START. Les cartes, formulaires, pages thématiques, navigation et footer suivent le mode sélectionné. Dans ce mode, la Hero utilise une surface anthracite plus claire et chaleureuse tout en conservant le contraste du logo officiel. La carte de France et son cartouche de synthèse n’ajoutent aucun fond, cadre ou ombre : ils laissent apparaître directement le fond de la Hero, y compris sur mobile. Le diagramme START Network Cycle reste une ancre sombre. Le motif orbital reste très discret afin de ne pas concurrencer le contenu. Les cartes de catégories doivent toujours révéler leur image sous un voile ivoire progressif, jamais sous une surface claire opaque.

Toute nouvelle surface doit fonctionner dans les deux modes et conserver au minimum un contraste AA. Ne jamais dépendre uniquement du changement de couleur pour communiquer un état. Les transitions de thème sont supprimées avec `prefers-reduced-motion`.

## 4. Architecture actuelle

```text
src/
├── components/
│   ├── FranceListingsMap.tsx
│   ├── Layout.tsx
│   └── ListingLocationMap.tsx
├── data/
│   ├── franceDepartments.geojson
│   └── mockListings.ts
├── pages/
│   ├── LegalNoticePage.tsx
│   ├── PrivacyPolicyPage.tsx
│   ├── TermsOfUsePage.tsx
│   ├── SubscriptionTermsPage.tsx
│   ├── CookiePolicyPage.tsx
│   └── ReportContentPage.tsx
├── App.tsx
├── index.css
└── main.tsx
```

`App.tsx` déclare les routes. `Layout.tsx` contient le header, les deux niveaux de navigation, le burger, la recherche et le footer.

## 5. Header responsive

Le header est sticky sur toutes les tailles.

Premier niveau : logo, navigation principale, Don, connexion et publication. Sous 1024 px, les liens et actions secondaires passent dans un burger accessible avec `aria-expanded` et `aria-controls`.

Second niveau :

- `Services`, `Éducation`, `Bricolage` à gauche ;
- recherche au centre ;
- `Santé`, `Événementiel`, `Conseil` à droite ;
- bordure de recherche de `0.5px` ;
- filtres vers `/annonces?category=...` ;
- recherche vers `/annonces?q=...`.

Sous 1280 px, les catégories deviennent une liste horizontale défilable sous la recherche.

## 6. Hero responsive

Sur grand écran : texte à gauche, carte à droite. Les colonnes sont rapprochées et la carte est légèrement décalée vers la gauche.

```text
START
RÉSEAU CHRÉTIEN
PROFESSIONNEL
```

Les trois lignes partagent les mêmes bords et `PROFESSIONNEL` est doré.

Sous 1024 px : une colonne centrée, titre limité à 300 px, paragraphe avec séparateur horizontal, CTA centrés, carte limitée à 650 px et indicateur « Découvrir » masqué.

Sous 640 px : titre limité à 260 px et 3 rem, libellé supérieur compact, CTA empilés, cartouche France réduit et padding vertical resserré.

## 7. Cartes géographiques France–Suisse

`FranceListingsMap.tsx` transforme le GeoJSON en chemins SVG, calcule les centroïdes et affiche les compteurs.

- conserver clic et Entrée/Espace ;
- conserver la sélection dorée ;
- ne pas réintroduire le contour bleu natif ;
- conserver le fond transparent et l'absence de bordure ;
- optimiser le GeoJSON avant la production.

`ListingsMap.tsx`, affiché dans le catalogue, combine les 96 départements métropolitains, les cinq départements d’outre-mer et le contour de la Suisse. La France utilise le contour doré START. La Suisse utilise l’accent bleu réseau avec un fond bleu très léger afin de rester immédiatement distincte. Une sélection de la Suisse recentre automatiquement Leaflet sur le pays.

La source `data/departments.ts` contient les 101 départements français et les 26 cantons suisses. Le filtre affiche d’abord le pays, puis le niveau administratif adapté : « Département » pour la France et « Canton » pour la Suisse. Les chevrons des listes sont dessinés par l’interface, avec un retrait droit constant, plutôt que par le style natif du navigateur.

`ListingLocationMap.tsx` utilise OpenStreetMap via React Leaflet.

### 7.1 START Network Cycle

`StartNetworkCycle.tsx` présente la raison d’être du réseau sur la page d’accueil, immédiatement sous la section des catégories. Il affiche le logo officiel au centre et construit le diagramme à partir d’une structure de données unique contenant textes, couleurs, icônes et positions.

L’ordre horaire et automatique est : Réduction d’impôt 60 %, Professionnels, Particuliers, Développement & maintenance, Humanitaire & Mission, puis Formation & Conférences. Une seule description est active à la fois. « Développement & maintenance » occupe l’emplacement inférieur du diagramme ; « L’argent du Royaume » est une conclusion distincte sous le cycle.

Le cycle démarre seulement lorsque la section entre dans le viewport via `IntersectionObserver` : la définition active reste masquée avant cette entrée. Il présente chaque étape une fois dans l’ordre, puis s’arrête sur la sixième étape au lieu de boucler. Il se suspend hors écran et lorsque l’onglet est masqué. Un clic ou un tap sélectionne immédiatement une étape et laisse sept secondes de lecture avant une éventuelle reprise du tour encore inachevé. Les timers sont nettoyés au démontage.

Sur desktop et tablette, le diagramme est centré et la définition active apparaît à proximité immédiate de l’icône concernée. Le logo central est visuellement prioritaire, tandis que l’orbite et les icônes restent compactes. Les six titres ont la même taille et restent visibles près de leur icône. Sur mobile, les libellés se repositionnent pour éviter les débordements et la définition active passe sous le diagramme. Toutes les connexions rejoignent directement le contour des icônes ; la connexion active se distingue par sa couleur, son épaisseur et sa lueur, sans pointe flottante ni animation de tirets. Contrôler en priorité 320, 390, 768, 1024 et 1440 px.

Chaque icône est un vrai bouton avec nom accessible et `aria-pressed`; la sélection combine couleur, luminosité, épaisseur et texte. `aria-live` annonce le contenu actif. `prefers-reduced-motion` supprime les impulsions et déplacements, sans masquer l’information. Le texte fiscal reste conditionnel et ne doit pas être reformulé comme une garantie juridique sans validation préalable.

## 8. Catalogue et URL

En mode Supabase, les annonces viennent de la RPC paginée `search_listings_v2`. `mockListings.ts` est réservé au mode statique. Les filtres restent dans l'URL :

```text
/annonces?q=...&country=...&department=...&category=...
```

`country` accepte actuellement `France` ou `Suisse`. `department` transporte soit un département français, soit un canton suisse selon le pays choisi. Un changement de pays efface toujours l’ancienne subdivision afin d’éviter une combinaison incohérente. Conserver cette règle lors du passage à Supabase.

## 9. Responsive à vérifier

- 320 px et 390 px : mobile ;
- 768 px : tablette ;
- 1024 px : bascule burger/hero ;
- 1280 px : bascule des catégories ;
- 1440 px et plus : disposition complète.

Vérifier le header sticky, le burger, le défilement des catégories, l'absence de débordement du titre, les CTA, la carte et les cartes d'annonces.

Règles responsive appliquées aux éléments récents :

- le sous-menu complet avec sous-catégories au survol est réservé au desktop à partir de 1280 px ; mobile et tablette utilisent un carrousel tactile affichant deux catégories ;
- la Hero place la carte de France avant le titre sous 1024 px et conserve des espacements compacts sous 640 px ;
- les dernières annonces passent de quatre à deux puis une carte par ligne ;
- les catégories passent automatiquement en colonnes selon la largeur disponible, sans largeur inférieure à 250 px ;
- la page de publication empile ses trois étapes sous 768 px et ses CTA sous 640 px ;
- la fiche annonce empile le profil sous le contenu à 1024 px, passe la photo principale en ratio 4/3 sous 768 px et empile sa légende sous 640 px ;
- tout nouveau composant ou ajustement visuel doit être contrôlé au minimum à 320, 390, 768, 1024 et 1440 px.

Les écrans de compte suivent également ces règles :

- `/connexion` et `/inscription` conservent une carte centrée, des champs pleine largeur et des zones tactiles d'au moins 44 px ;
- le lien discret « Accès administration » est affiché uniquement sur `/connexion` et reste lisible au clavier comme sur mobile ;
- `/abonnement` passe de deux formules à une colonne sous 768 px ; ses moyens de paiement s'empilent sous 640 px ;
- les tableaux de bord passent en une colonne, préservent les badges et autorisent les titres d'annonces à revenir à la ligne sans débordement.

## 10. Accessibilité

- tout bouton icône possède un nom accessible ;
- toutes les actions fonctionnent au clavier ;
- conserver un focus visible sur les contrôles classiques ;
- les départements SVG utilisent la sélection dorée comme indicateur ;
- ne pas imbriquer bouton et lien ;
- respecter `prefers-reduced-motion` lors de l'ajout d'animations.

## 11. Évolutions prévues

Les optimisations GeoJSON/bundle, Supabase, les dashboards, React Hook Form/Zod, le signalement, la publication, Stripe et la modération sont déjà implémentés. Le contact avec les professionnels reste volontairement limité au téléphone et à l’e-mail affichés selon les autorisations. L'exploitation de production reste à configurer sur les services externes selon le runbook.

Ne jamais exposer une clé `service_role` et ne jamais compter sur le masquage React comme seule protection.

### 11.1 Authentification et administration — état actuel

En mode Supabase, les formulaires e-mail et Google utilisent Supabase Auth. Un provider unique restaure la session et installe un seul listener global avec nettoyage au démontage. `/admin` exige un rôle de modération, tandis que les espaces personnels, `/publier` et `/abonnement` vérifient le type de compte.

Le mode statique conserve les parcours de démonstration sans créer de session. Il est explicitement séparé du mode Supabase et ne constitue jamais une autorisation.

En production, tous les utilisateurs utiliseront la même connexion. Après authentification, le rôle enregistré côté serveur déterminera la redirection vers l'espace particulier, professionnel ou administrateur. Le rôle `admin` ne doit jamais être sélectionnable à l'inscription ni déduit d'une donnée modifiable dans le navigateur.

Le CTA « Publier une annonce » ouvre `/publier`. Cette page présente le parcours obligatoire : compte professionnel, abonnement actif, puis publication. La création de compte depuis ce parcours présélectionne le type professionnel et conduit à `/abonnement`. Un compte particulier qui serait choisi à la place revient dans son espace et ne peut pas poursuivre vers l'abonnement de publication.

Lorsqu'un professionnel abonné crée une annonce, elle est publiée immédiatement après validation du dépôt multi-étapes. Les anciens statuts restent pris en charge par les règles de compatibilité et la modération.

### 11.2 Stripe — état actuel et branchement futur

`/abonnement` présente les formules professionnelles et ouvre une session Stripe Checkout créée par une Edge Function. Les webhooks synchronisent l’abonnement et le portail client permet sa gestion. Le droit de publier reste contrôlé côté serveur à partir de l’abonnement enregistré.

Un compte particulier ne peut pas souscrire : la route frontend et la base le refusent. Il conserve les fonctionnalités gratuites de consultation, favoris, contact, notes et commentaires. Il ne reçoit les coordonnées d'un professionnel que si l'abonnement de ce dernier est actif. À l'échéance, le profil et les annonces déjà publiées du professionnel restent visibles, mais ses coordonnées sont masquées aux particuliers. Un professionnel doit disposer d'un abonnement actif pour créer ou soumettre une nouvelle annonce et pour bénéficier de l'accès professionnel complet.

Le tableau de bord interne `/admin` servira à superviser les comptes, annonces, commentaires, signalements et états d'abonnement. Les paiements, factures, remboursements et litiges resteront administrés dans Stripe Dashboard.

### 11.3 Dons — état actuel

`/don` crée une session Stripe Checkout côté serveur pour un don ponctuel ou mensuel. Le montant, la fréquence et le consentement sont validés côté serveur ; le webhook et la fonction de statut confirment le résultat avant le message définitif.

Responsive : la présentation Impact/Formulaire passe en une colonne sous 1024 px ; les montants restent sur deux colonnes sous 640 px ; identité et moyens de paiement passent sur une colonne ; les champs et CTA conservent une hauteur tactile minimale de 48 px.

## 12. Avant livraison

```bash
cd frontend
npm run lint
npm run build
git diff --check
git status --short
```

Le build vérifie les cartes générées et `npm run bundle:check` impose les budgets JavaScript documentés dans `docs/PERFORMANCE.md`.

## 13. Catégories et composants associés

`src/data/categories.ts` est l'unique source des catégories et de leurs sous-catégories. Les composants ne doivent jamais recréer ces tableaux localement. Le contrat minimal d'une catégorie contient `id`, `slug`, `label` et `subcategories`. `description`, `icon`, `image` et `shortLabel` complètent ce contrat pour les besoins actuels de l'interface.

- `CategoryIcon.tsx` rend les icônes vectorielles ;
- `CategoryCard.tsx` rend une catégorie premium avec photo et compteur ;
- `CategoriesPage.tsx` affiche les quatorze catégories sur `/categories` ;
- `homeCategories` sélectionne les catégories mises en avant sur l'accueil ;
- `navigationCategories` fournit la navigation courte sans dupliquer les objets ;
- les liens utilisent `/annonces?category=<slug>` ;
- les slugs restent stables afin de préparer les futures URLs SEO.

### 13.1 Architecture des quatorze catégories

1. **Véhicules** (`vehicules`) : Voitures, Motos, Utilitaires, Camping-cars & caravanes, Camions & poids lourds, Bateaux, Pièces & équipements.
2. **Immobilier** (`immobilier`) : Vente, Location, Locations saisonnières, Bureaux & commerces, Terrains, Parkings & garages, Immobilier professionnel.
3. **Emploi** (`emploi`) : Offres d'emploi, Missions, Intérim, Alternance, Stages, Freelance.
4. **Services** (`services`) : Artisans & travaux, Dépannage, Déménagement, Transport & livraison, Nettoyage, Jardinage, Informatique, Événementiel, Services aux entreprises.
5. **Maison & Jardin** (`maison-jardin`) : Meubles, Décoration, Électroménager, Bricolage, Jardin & extérieur, Matériaux, Outillage.
6. **Mode & Accessoires** (`mode-accessoires`) : Vêtements, Chaussures, Sacs, Montres, Bijoux, Accessoires.
7. **Multimédia** (`multimedia`) : Téléphones, Ordinateurs, Tablettes, TV, Audio, Photo & vidéo, Consoles & jeux vidéo.
8. **Loisirs** (`loisirs`) : Sports, Vélos, Musique & instruments, Livres, Jeux & jouets, Collection, Loisirs créatifs.
9. **Animaux** (`animaux`) : Accessoires, Équipements, Services pour animaux et autres annonces autorisées par la réglementation applicable.
10. **Matériel professionnel** (`materiel-professionnel`) : BTP, Matériel agricole, Matériel industriel, Machines & outils, Restauration, Matériel de magasin, Matériel informatique professionnel, Mobilier de bureau, Stocks & lots professionnels.
11. **Commerce & Entreprise** (`commerce-entreprise`) : Fonds de commerce, Entreprises à vendre, Locaux commerciaux, Franchise, Matériel commercial, Stocks & déstockage, Fournitures professionnelles.
12. **Agriculture** (`agriculture`) : Matériel agricole, Tracteurs, Machines agricoles, Équipements et fournitures agricoles.
13. **BTP & Industrie** (`btp-industrie`) : Engins de chantier, Machines industrielles, Outillage professionnel, Échafaudages, Matériaux, Équipements d'atelier, Manutention & stockage.
14. **Autres annonces** (`autres-annonces`) : Objets divers, Lots, Déstockage, Dons, Autres.

START reste une plateforme généraliste pour particuliers et professionnels. Services, Matériel professionnel, Commerce & Entreprise, Agriculture et BTP & Industrie doivent toutefois bénéficier d'une prise en charge particulièrement visible. La navigation ne montre pas les quatorze catégories simultanément : elle privilégie Véhicules, Immobilier, Emploi, Services, Maison & Jardin, Multimédia, Loisirs, Matériel professionnel et Commerce & Entreprise, puis propose « Toutes les catégories ».

Les sous-catégories doivent être réutilisables dans la recherche, les filtres, le dépôt d'annonce et les futures pages SEO. Toute évolution passe d'abord par `categories.ts`.

## 14. Cartes professionnelles et annonces

`ListingCard.tsx` décrit actuellement une carte avec image, catégorie, titre, localisation, prix, note, avis et favori. Les contrôles interactifs restent séparés : le cœur ne navigue pas et le lien d'avis ouvre l'ancre `#avis` de la fiche.

La note est affichée directement dans le pied de chaque carte sous la forme
`note/5`, avec cinq étoiles dorées (les étoiles restantes sont estompées) et le
nombre d'avis. Une annonce sans avis conserve la même zone d'action avec
`0/5 (0 avis)` afin que le parcours d'évaluation reste visible et cliquable.
Les données de démonstration incluent notamment la carte « Maison & Jardin » à
`3/5 (3 avis)` pour vérifier le rendu des cartes test. La source de vérité des
avis réels reste `listing_reviews` et la section `#avis` de la fiche annonce.

La cible ne doit cependant pas ressembler à une fiche produit. Une carte professionnelle privilégie, selon son type : catégorie, organisation ou professionnel, métier ou activité, courte description, localisation, compétences ou services, vérification et CTA. La photographie est facultative et peut être remplacée par un avatar, des initiales, un logo ou une icône.

Les variantes métier doivent respecter leur propre hiérarchie :

- **Professionnels** : identité, expertise, services, localisation, confiance, vérification et contact ;
- **Emploi & Missions** : intitulé, organisation, localisation, contrat ou mission, date, compétences et CTA ;
- **Associations & Entraide** : mission, besoin, localisation, domaine d'action et possibilités de participation ;
- **Églises & Communautés** : localisation, activités, informations essentielles, contact et carte lorsque pertinente ;
- **Événements** : date très identifiable, nom, lieu, catégorie, organisateur et informations utiles.

La refonte de ces cartes est une étape d'implémentation ultérieure et ne fait pas partie de la présente mise à jour documentaire.

## 15. Sections institutionnelles et éléments partagés

Vision, À propos, Notre mission, Pourquoi START et Rejoindre le réseau peuvent employer davantage d’espace négatif, de grandes typographies, des chiffres clés, Gold Glow et `Discreet Network Signature`. Ces pages peuvent être plus expressives que les écrans fonctionnels.

Le header et le footer appartiennent au système partagé et conservent la même identité sur toutes les pages. Le footer peut utiliser le motif réseau à très faible opacité et regrouper navigation, catégories, ressources, newsletter, informations institutionnelles et invitation à rejoindre le réseau.

## 16. Critère de décision visuelle

Avant de valider un composant, se demander : « ressemble-t-il à une plateforme professionnelle de réseau et d'annonces, ou à une boutique ? » S'il évoque une boutique, revoir la hiérarchie, réduire le rôle de la photographie et du prix, puis remettre en avant identité, compétence, contexte et mise en relation.

## 17. Animations et révélation au scroll

Les titres, paragraphes et textes interactifs utilisent une révélation progressive lors de leur entrée dans la zone visible. Les `div` et `span` porteurs de texte sont également inclus afin de ne laisser aucune accroche, étiquette ou compteur statique. L'animation soutient la lecture et le caractère premium du site sans ralentir l'accès aux informations.

- révélation jouée une seule fois par élément ;
- fondu accompagné d'un déplacement vertical court ;
- durée principale de `620ms` avec `cubic-bezier(0.22, 1, 0.36, 1)` ;
- décalage progressif de `75ms`, limité à sept niveaux ;
- déplacement vertical initial de `16px`, sans flou ;
- affichage immédiat sans transition avec `prefers-reduced-motion: reduce`.

Le système est centralisé dans `Layout.tsx` avec un suivi léger du défilement et du redimensionnement. Les styles se trouvent dans `src/index.css` via `data-scroll-reveal` et `is-visible`. Ne pas recréer ce mécanisme dans chaque page.

## 18. Responsive des annonces et évaluations

La carte du catalogue, la barre de recherche, les fiches et les avis suivent les règles suivantes :

- grand écran : carte large, barre de recherche en cinq colonnes et fiche en deux colonnes ;
- tablette : barre de recherche en deux colonnes, fiche et profil professionnel empilés ;
- mobile : carte portée à `430px`, barre en une colonne, boutons pleine largeur et marges latérales réduites ;
- le cartouche de compteur de la carte ne doit jamais recouvrir les contrôles Leaflet ;
- les étoiles peuvent revenir à la ligne et leur taille est réduite sous `640px` ;
- la ligne de note des cartes reste compacte, peut passer sur deux lignes et conserve une cible cliquable vers `#avis` ;
- les coordonnées privées et le formulaire d'avis conservent la même règle d'accès sur tous les écrans ;
- les cartes de résultats utilisent un espacement vertical réduit progressivement sur tablette et mobile.

## 19. Rôles et espaces de compte

Le frontend prévoit trois rôles :

- **particulier** : compte gratuit, consultation, favoris, contact des professionnels abonnés, notes et commentaires, sans abonnement professionnel ni publication ;
- **professionnel** : profil public et gestion des annonces, avec abonnement actif obligatoire pour créer ou soumettre une annonce et obtenir l'accès professionnel complet ; après expiration, le profil et les annonces publiées restent lisibles mais les contacts sont masqués aux particuliers ;
- **administrateur** : supervision des comptes, validations professionnelles, abonnements, annonces, commentaires et signalements.

Toutes les pages publiques et toutes les annonces publiées restent consultables sans connexion. Le visiteur voit le contenu de l'annonce et le profil public, mais jamais le téléphone, l'adresse e-mail ni l'adresse postale de contact. La création d'un compte particulier gratuit est nécessaire pour révéler les coordonnées d'un professionnel dont l'abonnement est actif.

Un membre actif peut commenter une annonce publiée. Un compte suspendu ne peut plus accéder aux coordonnées privées ni créer de commentaire ou d'annonce. L'interface doit présenter cet état sans proposer une nouvelle inscription à un utilisateur déjà connecté. Les administrateurs conservent les accès nécessaires à la consultation des contacts et à la modération des commentaires.

Les espaces de compte et d’administration sont protégés côté React selon le profil courant, et les permissions définitives sont appliquées par les politiques RLS et fonctions SQL. Le mode statique reste une démonstration locale et ne constitue jamais une sécurité.
