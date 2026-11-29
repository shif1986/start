# Déploiement — START

## Environnements

| Environnement | Branche / déclencheur | Frontend | Supabase |
| --- | --- | --- | --- |
| Local | poste développeur | Vite sur `localhost` | Supabase CLI local |
| Preview | pull request | URL éphémère fournie par l’hébergeur | staging, jamais production |
| Staging | branche `develop` | projet de préproduction | projet Supabase staging |
| Production | branche `main` + validation manuelle | domaine public | projet Supabase production |

Le frontend est une application Vite statique. L’hébergeur doit rediriger les routes applicatives vers `index.html` afin que React Router traite les URLs comme `/annonce/...` et `/admin`. Il doit aussi permettre une vraie réponse HTTP 404 pour les URLs inexistantes ; la page 404 React seule ne change pas le statut du fallback SPA.

## Configuration Netlify

Le fichier `netlify.toml` à la racine configure automatiquement :

- `frontend` comme dossier de base ;
- `npm run build` comme commande de construction ;
- `frontend/dist` comme dossier publié ;
- Node.js 24, comme la CI ;
- les redirections des routes React connues vers `index.html` et une vraie page HTTP 404 pour les autres chemins ;
- le cache immuable des ressources Vite versionnées et la revalidation de `index.html`, `robots.txt` et `sitemap.xml` ;
- les en-têtes HTTP de protection compatibles avec Supabase et Stripe.

Dans Netlify, sélectionner `main` comme branche de production. Les déploiements de `develop` doivent rester désactivés ou être réservés au site de staging. Regrouper les changements dans un seul push validé évite de consommer inutilement les déploiements Netlify.

Déclarer `startreseauchretien.com` comme domaine principal et `www.startreseauchretien.com` comme alias. Attendre que Netlify confirme le certificat TLS avant d’activer les paiements réels. La redirection `www` vers le domaine principal est définie dans `netlify.toml`.

Les routes React connues sont déclarées dans `netlify.toml`. Le dernier fallback sert `frontend/public/404.html` avec un statut HTTP 404. Toute nouvelle route applicative doit donc être ajoutée à la fois dans React et dans `netlify.toml`. Les slugs dynamiques inexistants restent une limite d’une SPA statique : leur statut dépendrait d’un pré-rendu ou d’un rendu serveur connecté aux données.

La commande `npm run check:netlify` contrôle cette correspondance et s’exécute également dans la CI.

## Variables frontend

Configurer dans chaque environnement d’hébergement :

- `VITE_DATA_SOURCE=supabase` ;
- `VITE_SUPABASE_URL` ;
- `VITE_SUPABASE_PUBLISHABLE_KEY` ;
- `VITE_PUBLIC_SITE_URL`, uniquement pour le domaine HTTPS définitif (canoniques et sitemap) ;
- les éventuels endpoints publics documentés dans `frontend/.env.example`.

Ces variables doivent être ajoutées dans **Netlify → Site configuration → Environment variables**. Elles ne doivent pas être écrites dans `netlify.toml` ni commitées.

Une variable préfixée par `VITE_` est intégrée au JavaScript public. Ne jamais y placer de clé `service_role`, secret Stripe, mot de passe de base ou jeton d’accès.

## Secrets GitHub pour les migrations

Créer deux environnements GitHub protégés, `staging` et `production`, puis définir dans chacun :

- `SUPABASE_ACCESS_TOKEN` ;
- `SUPABASE_PROJECT_ID` ;
- `SUPABASE_DB_PASSWORD`.

L’environnement `production` doit exiger une approbation. Le workflow `Déployer les migrations Supabase` est manuel : il affiche d’abord le dry-run, puis applique les migrations versionnées.

La migration `202611290001_add_professional_website.sql` doit être appliquée
avant d'utiliser en production le champ « Site internet » des profils et des
annonces professionnelles. Elle ajoute `profile_contacts.website_url` et met à
jour les RPC `update_my_profile` et `get_listing_detail`. Déployer d'abord la
migration (staging puis production), puis le frontend ; l'ancien frontend reste
compatible pendant la transition.

## Déroulement recommandé

1. Ouvrir une pull request vers `develop` et attendre les trois jobs de qualité.
2. Déployer le frontend en preview et effectuer la recette ciblée.
3. Fusionner dans `develop`, déployer les migrations vers `staging`, puis le frontend staging.
4. Exécuter la recette de non-régression.
5. Ouvrir une pull request `develop` vers `main`.
6. Après validation, lancer manuellement les migrations `production`, puis déployer le frontend.
7. Exécuter la vérification post-déploiement ci-dessous.

Lancer ensuite `npm run smoke:deployment -- https://domaine-cible.example` ou le workflow manuel **Recette HTTP après déploiement**. Le runbook complet se trouve dans [EXPLOITATION.md](EXPLOITATION.md).

## Vérification post-déploiement

- la page d’accueil, le catalogue et une fiche annonce répondent sans erreur ;
- inscription, connexion, déconnexion et callback OAuth fonctionnent ;
- les routes particulier, professionnel et admin appliquent les bons droits ;
- publication, image, favori, avis et signalement fonctionnent ;
- l'adresse professionnelle complète et le lien « Site internet » apparaissent
  dans une fiche pro, sur desktop et sur mobile ;
- la Hero et le carrousel des catégories restent lisibles à 320px, 390px,
  768px, 1024px et 1440px ;
- aucun secret ni message technique sensible n’apparaît dans le navigateur ;
- les erreurs Supabase, webhooks et paiements sont surveillées côté plateforme.

## Rollback

Ne pas modifier ni supprimer une migration déjà appliquée. Pour une erreur applicative, redéployer l’artefact frontend précédent. Pour une erreur de schéma, créer une nouvelle migration corrective, la tester localement et sur staging, puis la déployer avec le même workflow.

Avant une migration destructive, produire une sauvegarde vérifiée et documenter explicitement la restauration. Si la compatibilité entre ancien et nouveau frontend est incertaine, appliquer une stratégie en deux temps : ajout compatible, déploiement du code, puis retrait dans une migration ultérieure.
