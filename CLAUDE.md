# Studio — L'Atelier de l'Existant

Contexte pour Claude Code. À lire avant toute modification.

## Le projet

Application web de rédaction des livrables de diagnostic du bâti ancien pour **L'Atelier de l'Existant**
(Lorine Gratadour). Elle remplace Word : saisie pas à pas (zones, photos, fiches désordres,
préconisations, synthèse), aperçu A4 en direct, export PDF paginé. Elle couvre aussi la gestion de
l'activité (devis, factures, agenda, prospection, relation client).

- **Utilisatrice** : Lorine Gratadour. Le projet Supabase (si mode en ligne) est **à son nom**.
- **Dépôt GitHub** : `n5gjzt44ms-boop/atelier-existant-studio` (compte de Benoît Prudhomme), publié sur
  https://n5gjzt44ms-boop.github.io/atelier-existant-studio/. Sur ce compte, ne toucher qu'à **ce
  dépôt** : jamais aux autres dépôts de Benoît (Valvora, ProgMeca, etc.).
- **Répondre en français**, avec des mots simples : l'utilisatrice n'est pas développeuse.
- **Solutions gratuites uniquement.**
- **Aucun lien avec l'organisation Supabase « ProgMeca »** de Benoît (projets Mecapp et Valvora). Ne
  jamais l'utiliser, ni d'outil ou de connecteur branché dessus (par exemple un connecteur Supabase
  relié à ProgMeca) pour ce projet.
- Supabase : seulement la clé **publishable** (`sb_publishable_…`) côté application ; jamais la clé
  secrète / `service_role`. La sécurité repose sur les règles RLS (`supabase/migrations`).

## Commandes

```bash
npm install
npm run dev              # http://localhost:3000
npm run typecheck        # tsc --noEmit
npm run build:static     # version publiée : dossier out/ (sans serveur, PDF par l'impression du navigateur)
```

Publication : chaque envoi (push) sur `main` déclenche `.github/workflows/publier.yml`, qui construit
`out/` et le publie sur GitHub Pages. Le site fonctionne dans un sous-dossier
(`https://<compte>.github.io/<depot>/`) grâce aux chemins relatifs (`assetPrefix: './'`, `ASSET_BASE`
vide en statique) : ne pas introduire de chemins absolus (`/logo.png`, `fetch('/…')`).

## Données

- **Mode local** (par défaut) : tout est dans le navigateur, IndexedDB base `atelier-existant`,
  magasin `kv`, clés `atelier-existant:dossiers:v1` (dossiers, photos comprises en data URL) et
  `atelier-existant:bibliotheque:v1`. Ces données sont liées à l'adresse du site : changer d'adresse =
  repartir vide, sauf import.
- **Mode en ligne** : Supabase, configuré depuis l'appli (« Mode local · passer en ligne », réglage
  gardé dans le navigateur, aucune variable de build nécessaire). Tables `dossiers`, `bibliotheques`,
  stockage privé des photos (`supabase/migrations/20261115000000_init.sql`). Connexion par
  mot de passe (comptes créés dans le tableau de bord Supabase, inscriptions désactivées).
- **Sauvegarde complète** (page Dossiers) : un fichier JSON `{ format: 'atelier-existant-sauvegarde',
  dossiers, bibliotheque }` ; « Importer » le relit et propose de restaurer la bibliothèque.
  `outils/sauvegarde-ancien-site.js` produit le même fichier depuis la console d'un ancien site.
- Ne jamais écrire de migration destructive ; tout changement de schéma des dossiers passe par
  `lib/migrate.ts` (`normalizeDossier`, idempotent).

## Repères dans le code

- `app/page.tsx` : routeur client (accueil, dossiers, studio, bibliothèque, devis…).
- `components/Studio.tsx` : étapes de rédaction + aperçu (clic dans l'aperçu → ouvre l'endroit
  correspondant ; numéros de page calculés par `lib/pagesApercu.ts`, même découpage que le PDF).
- `components/ReportPreview.tsx` : le livrable (une `section.report-page` par partie, `data-anchor`).
- `lib/pagination.ts` : export PDF paginé avec paged.js (pieds de page, « Page n / N »).
- `components/FicheDesordreEditor.tsx`, `lib/fiches.ts` : fiches désordres. Numérotation automatique
  (`renumeroter`) par zone puis du moins urgent (P3) au plus urgent (P1) ; « hypothèse à vérifier »
  rendue en italique ; propositions d'amélioration ; fiches relues → bibliothèque.
- Bibliothèque : `lib/library.ts` (`normalizeLibrary`, fusion des lots livrés via
  `LOTS_ENRICHISSEMENT` + `lotsLivres`), `lib/templates.ts`, `lib/preconisations.ts`,
  `lib/biblio2026*.ts` (lots d'enrichissement ; `biblio2026c.ts` = textes rédigés par Lorine
  Gratadour, à considérer comme la référence de style : « Nous avons relevé… », « Nous préconisons… »,
  listes à tirets). `lib/catalogue.ts` : catégories (ouvrage / nature d'intervention), recherche avec
  synonymes, corps d'état = **métiers** uniquement, fusion des doublons.
- Priorités : P1 « Urgent », P2 « À court terme », P3 « À moyen terme » (`lib/constants.ts`).
- Pour ajouter du contenu à la bibliothèque des utilisateurs existants : créer un nouveau lot
  (identifiant unique) dans `LOTS_ENRICHISSEMENT` ; ne pas modifier les entrées déjà livrées.

## Méthode

**Publication automatique (règle de travail demandée par Benoît)** : pour chaque changement demandé,
le faire de bout en bout sans redemander la permission de publier :
0. `git pull --rebase` avant toute modification : Benoît et Lorine travaillent chacun depuis leur
   ordinateur (Lorine est collaboratrice du dépôt, `GUIDE-GITHUB.md` partie 4) ; en cas de conflit,
   s'arrêter et expliquer ;
1. modifier le code ;
2. `npm run typecheck` puis `npm run build:static` : tout doit passer (sinon corriger, ne pas publier) ;
3. vérifier le parcours concerné dans le navigateur quand c'est visible à l'écran ;
4. `git add` des fichiers modifiés, `git commit` (message court en français), `git push` sur `main`
   (remote `origin` = `n5gjzt44ms-boop/atelier-existant-studio`, et seulement lui) ;
5. suivre « Publier le site » (`gh run watch`), vérifier
   https://n5gjzt44ms-boop.github.io/atelier-existant-studio/ et résumer en français.

Demander avant : tout changement de schéma de données ou risque pour les données déjà saisies, toute
action sur un autre dépôt, sur les réglages GitHub ou sur Supabase.

- Vérifier dans un navigateur (Puppeteer est en dépendance optionnelle) : parcours concerné +
  export PDF, avant de publier.
- Limiter le nombre de publications inutiles ; regrouper les changements.
- Ne jamais toucher aux données de l'utilisatrice sans sauvegarde préalable.

## État actuel

- En ligne sur GitHub Pages depuis le 22/11/2026 (dépôt créé et publié ce jour-là).
- Données de Lorine pas encore récupérées de l'ancien site Netlify (`GUIDE-GITHUB.md`, parties 1 et 2),
  dont un dossier en cours.

## Journal

- 22/11/2026 : import initial, dépôt `n5gjzt44ms-boop/atelier-existant-studio`, GitHub Pages activé.
- 23/11/2026 : `GUIDE-GITHUB.md` mis à jour, publication automatique, `.claude/` (réglages, aperçu,
  `/fin-de-session`).
- 08/12/2026 : guide pour que Lorine travaille depuis son ordinateur (compte GitHub collaboratrice,
  son abonnement Claude) ; `git pull --rebase` avant chaque modification.
- 08/12/2026 (session Claude de Lorine) : accès au dépôt depuis le compte GitHub de Lorine
  (collaboratrice). Son dossier en cours est encore dans son navigateur, sur l'ancien site Netlify :
  à récupérer avec `outils/sauvegarde-ancien-site.js` puis « Importer » (`GUIDE-GITHUB.md`,
  parties 1 et 2). L'accès Netlify n'aide pas : les dossiers sont dans le navigateur, pas sur Netlify.
  Dépôt public : n'y écrire aucun nom de client ni donnée personnelle.
- 13/12/2026 : `lib/trous.ts` (`retirerTrous`) : les passages « … » non complétés des textes types
  (mesures, listes de choix « (a / b) », « Libellé : … ») sont retirés quand un texte type remplit une
  fiche (`applyTemplate`, `completerFiche`) ; suggestion « trous » avec « Appliquer » pour les fiches
  existantes. « Ajouter à ma bibliothèque » affiche toujours un message (ajouté, ou pourquoi pas).
  Bouton « Vérifier l’orthographe » (LanguageTool) plus visible.

## À prévoir

- Next.js 14.2.15 est signalé vulnérable par npm ; le site publié est statique (aucun serveur), donc
  peu exposé, mais une mise à jour vers une version corrigée de Next 14 est à faire puis à vérifier.
