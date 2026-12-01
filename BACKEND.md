# Back-end — START

Ce document est la référence unique pour le back-end Supabase. Le code se trouve dans `backend/supabase/`, mais **toutes les commandes se lancent depuis la racine du projet**. Il n'est jamais nécessaire d'exécuter `cd backend`.

## 1. Objectif du back-end

Fournir une base PostgreSQL sûre et versionnée pour :

1. les profils et rôles ;
2. les catégories imbriquées ;
3. les champs dynamiques par catégorie ;
4. les annonces et leur workflow de modération ;
5. les images ;
6. les favoris ;
7. les signalements ;
8. la recherche publique filtrée.

Supabase apporte PostgreSQL, Auth, Storage et les fonctions RPC. La migration SQL est la source de vérité : les changements manuels dans Studio ne remplacent jamais une migration.

## Convention d'affichage des titres

La taille des titres du carrousel de catégories est une règle du front-end et
ne doit pas être stockée en base ni renvoyée par les fonctions RPC. Le titre de
la carte active est rendue à `26px` avec un interligne de `1.15` (`24px` sur
mobile), afin de rester proportionnée aux titres de section. Les cartes
secondaires utilisent un libellé compact indépendant. Toute évolution de cette règle se documente dans
`FRONTEND.md` et `GUIDE_FRONTEND.md`, puis se vérifie dans les vues responsive.
Le contrat de données reste identique à tous les breakpoints (`320px` à
`1440px`) : seul le conteneur et la disposition des cartes changent côté
interface, jamais le titre, le slug ou le nombre d'annonces retourné.

## 2. Commandes depuis la racine

Docker doit être démarré pour l'environnement Supabase local.

```bash
npx supabase start --workdir backend
npx supabase db reset --workdir backend
npx supabase test db --workdir backend
npx supabase stop --workdir backend
```

- `start` démarre les services locaux ;
- `db reset` rejoue toutes les migrations puis le seed ;
- `test db` lance les tests pgTAP ;
- `stop` arrête proprement les services.

## 3. Organisation des fichiers

```text
backend/
└── supabase/
    ├── config.toml
    ├── migrations/
    │   ├── 202608120001_marketplace_foundation.sql
    │   └── 202608280001_harden_marketplace_foundation.sql
    ├── seed.sql
    └── tests/
        └── database/
            ├── marketplace.test.sql
            └── security.test.sql
```

Chaque évolution de schéma reçoit une nouvelle migration horodatée. Une migration déjà partagée ou déployée ne doit pas être réécrite.

## 4. Modèle de données initial

| Table | Responsabilité |
|---|---|
| `profiles` | identité privée, rôle, type de compte et vérification |
| `profile_contacts` | coordonnées professionnelles protégées selon le type de compte et l'abonnement |
| `public_profiles` | vue publique limitée, sans coordonnées privées |
| `categories` | catégories et sous-catégories |
| `category_fields` | définition des champs dynamiques |
| `category_field_options` | options des champs select/multi-select |
| `listings` | contenu principal et statut d'une annonce |
| `listing_images` | métadonnées et ordre des images |
| `listing_field_values` | valeur JSON d'un champ dynamique |
| `listing_comments` | commentaires publics modérables des membres actifs |
| `favorites` | relation unique utilisateur/annonce |
| `reports` | signalements et traitement de modération |

Les avis structurés (`listing_reviews`), commentaires historiques, plans, abonnements, paiements de dons et événements Stripe sont également présents.

## 5. Workflow d'une annonce

```text
nouvelle annonce : draft → published
published → sold | archived
anciens parcours : draft ↔ pending, rejected → draft | archived
```

- le dépôt multi-étapes crée d'abord la ligne technique puis la publie immédiatement après validation des champs et images ;
- un professionnel doit avoir un abonnement actif pour créer ou publier ;
- un professionnel peut modifier son annonce sans repasser par un brouillon ;
- la modération peut refuser une annonce publiée, suspendre un profil et gérer `is_featured` ;
- une annonce `published` possède obligatoirement `published_at` ;
- le propriétaire d'une annonce ne peut jamais être changé par le vendeur.

Ces règles ne sont pas seulement affichées dans React : elles sont protégées par RLS, contraintes et triggers PostgreSQL.

## 6. Sécurité et RLS

Toutes les tables exposées ont RLS activé.

### Visiteur anonyme

- lit les profils publics ;
- lit les catégories actives et leurs champs ;
- lit uniquement les annonces publiées ;
- lit les images associées aux annonces visibles ;
- ne crée ni favori ni signalement.

### Utilisateur authentifié

- modifie uniquement son profil public ;
- ne peut modifier ni son rôle ni son badge vérifié ;
- gère uniquement ses favoris ;
- crée ses propres signalements ;
- un particulier ne peut ni souscrire un abonnement professionnel ni créer une annonce ;
- un particulier peut consulter les coordonnées d'un professionnel uniquement tant que celui-ci possède un abonnement actif ;
- un professionnel avec abonnement actif peut créer et soumettre ses annonces et consulter les coordonnées professionnelles ;
- un professionnel sans abonnement actif ne peut pas créer ni soumettre d'annonce et ne lit que ses propres coordonnées privées ;
- un compte suspendu ne peut plus lire les coordonnées, commenter, créer ou soumettre une annonce ;
- un membre actif peut commenter une annonce publiée et gérer uniquement ses propres commentaires ;
- stocke ses images uniquement sous `listing-images/{userId}/{listingId}/...` lorsqu'il possède l'annonce.

L'expiration d'un abonnement ne supprime ni le profil public ni les annonces déjà publiées. Ces contenus restent consultables, mais le téléphone, l'e-mail et l'adresse postale du professionnel expiré sont masqués aux particuliers dans `profile_contacts` comme dans `get_listing_detail`. Les commentaires sont disponibles aux membres actifs et peuvent être masqués par la modération. Les avis structurés sont stockés dans `listing_reviews`, affichés sur la fiche et résumés sur les cartes (`x/5`, nombre d'avis) lorsqu'ils existent.

### Modérateur/admin

- gère catégories et champs dynamiques ;
- publie, refuse, suspend ou met en avant une annonce ;
- consulte et modère les avis de `listing_reviews` via la fonction `moderate_review` ;
- traite les signalements ;
- modifie rôle et vérification d'un profil selon l'interface administrative future.

La fonction `is_admin()` reconnaît les rôles `moderator` et `admin`. Le nom reste court, mais sa définition est explicite dans la migration.

## 7. Storage

Le bucket public `listing-images` accepte seulement :

- JPEG ;
- PNG ;
- WebP ;
- AVIF ;
- taille maximale : 8 Mio par fichier.

Chemin obligatoire :

```text
listing-images/{userId}/{listingId}/{uuid}.webp
```

Le front-end compresse avant envoi. Le back-end contrôle le type, la taille et le propriétaire du premier segment. La table `listing_images` conserve seulement les métadonnées et l'ordre.

## 8. Contrat de recherche

La fonction RPC `search_listings` accepte :

| Paramètre | Type | Règle |
|---|---|---|
| `search_query` | texte/null | titre et description, sans accent |
| `category_slug` | texte/null | slug exact |
| `city_query` | texte/null | ville partielle, sans accent |
| `min_price` | numeric/null | borne incluse |
| `max_price` | numeric/null | borne incluse |
| `sort_order` | texte | `recent`, `price_asc`, `price_desc` |
| `page_size` | entier | limité côté SQL à 1–100 |
| `page_offset` | entier | minimum 0 |

Elle retourne seulement les annonces publiées, place les annonces à la une en premier et fournit l'image principale ainsi que l'état favori de l'utilisateur courant.

## 9. Ordre de réalisation TDD

Chaque tranche suit : **test pgTAP rouge → migration SQL → reset local → test vert → test RLS par rôle**.

Les tranches fondation, sécurité/RLS, dépôt, coordonnées, abonnements, avis, signalements, modération, Stripe et dons possèdent des migrations et tests pgTAP. Après toute modification, la suite complète doit repartir d'une base locale réinitialisée avant un envoi distant.

Le total des assertions n'est pas figé dans ce document. Exécuter `npx supabase db reset --workdir backend`, puis `npx supabase test db --workdir backend` et exiger `Result: PASS`.

## 10. Règles de migration

1. écrire le test qui exprime le nouveau contrat ;
2. créer une nouvelle migration ;
3. exécuter `npm run backend:reset` ;
4. exécuter `npm run backend:test` ;
5. inspecter les warnings PostgreSQL ;
6. régénérer les types TypeScript Supabase avant de modifier le front-end ;
7. ne jamais utiliser la clé `service_role` dans le navigateur ;
8. ne jamais désactiver RLS pour contourner un problème de politique.

## 11. Définition de « terminé »

Une tranche back-end est terminée uniquement quand :

1. la migration repart d'une base vide ;
2. le seed est rejouable sans doublon ;
3. tous les tests pgTAP passent ;
4. chaque table exposée a RLS activé ;
5. les scénarios anonyme, propriétaire, autre utilisateur et admin sont testés ;
6. les entrées invalides échouent avec une règle explicite ;
7. le front-end consomme un contrat typé et documenté dans `FRONTEND.md`.
