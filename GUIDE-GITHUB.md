# Le Studio sur GitHub (gratuit, sans crédits)

Le Studio est déjà en ligne :

**https://n5gjzt44ms-boop.github.io/atelier-existant-studio/**

- Dépôt GitHub : `n5gjzt44ms-boop/atelier-existant-studio` (compte de Benoît, dépôt public, à part de
  ses autres projets).
- Dossier sur l'ordinateur de Benoît : `Documents\atelier-existant-studio`.
- Publication : automatique à chaque envoi sur `main` (2 à 3 minutes), par GitHub Pages.

Il reste à **récupérer les données de Lorine** (parties 1 et 2). L'ordre compte : **d'abord
sauvegarder**, ensuite importer.

---

## 1. Sauvegarder tout ce qui est dans l'ancien site (dans le Chrome de Lorine)

Les dossiers et la bibliothèque sont enregistrés dans le navigateur, à l'adresse de l'ancien site
(`capable-bonbon-403d66.netlify.app`). Ils ne suivront pas tout seuls : on les met dans un fichier.

1. Sur app.netlify.com, connectez-vous avec le compte **l.gratadour12** (le site est protégé : sans
   cette connexion, il affiche « This site is private »).
2. Dans **le même Chrome que d'habitude**, ouvrez l'ancien site : votre dossier en cours doit apparaître.
3. Appuyez sur **F12**, onglet **Console**.
4. Ouvrez le fichier `outils/sauvegarde-ancien-site.js` (Bloc-notes), copiez tout, collez dans la
   console, appuyez sur **Entrée**. Si Chrome refuse le collage, tapez d'abord `allow pasting` puis
   Entrée, et recollez.
5. Un fichier `atelier-sauvegarde-complete-….json` se télécharge : dossiers, photos et bibliothèque.
   **Gardez-le précieusement** (copie sur clé USB ou dans un cloud).

Rien n'est effacé de l'ancien site : c'est une copie.

## 2. Retrouver les dossiers sur la nouvelle adresse

1. Ouvrez **https://n5gjzt44ms-boop.github.io/atelier-existant-studio/** (dans le Chrome de Lorine)
   → **Dossiers** → **Importer** → choisissez le fichier de l'étape 1.
2. Un bandeau propose **« Restaurer la bibliothèque »** : cliquez-le pour retrouver vos désordres,
   préconisations et phrases personnalisés.
3. Vérifiez votre dossier en cours, puis continuez à rédiger normalement. Ajoutez l'adresse à vos
   favoris.

Pensez à cliquer **« Sauvegarde complète »** (page Dossiers) de temps en temps : c'est votre copie de
secours. Les données restent dans le navigateur : vos dossiers et vos clients ne sont **pas** dans le
code publié, seuls le logiciel et les textes de la bibliothèque sont visibles.

## 3. Faire évoluer le logiciel avec Claude Code

- Ouvrez Claude Code (application Claude, onglet Code) sur le dossier
  `Documents\atelier-existant-studio`. Le fichier `CLAUDE.md` lui donne tout le contexte.
- Demandez simplement le changement voulu, en français. Claude Code le fait, vérifie que tout
  fonctionne, puis l'envoie lui-même sur `main` : le site se met à jour tout seul en 2 à 3 minutes,
  sans limite de crédits. Il donne ensuite l'adresse pour vérifier.
- En fin de séance, la commande `/fin-de-session` met à jour `CLAUDE.md` (ce qui a été fait, ce qui
  reste à faire) pour que la séance suivante reparte du bon endroit.
- Claude Code ne touche qu'à ce dépôt : jamais aux autres projets GitHub de Benoît.

## 4. Lorine : faire évoluer le logiciel depuis son ordinateur (son abonnement Claude)

À faire une seule fois. Compter environ 30 minutes.

**1. Créer son compte GitHub (Lorine)**
- Sur github.com → **Sign up**, avec son adresse e-mail. C'est gratuit.
- Donner son **nom d'utilisateur GitHub** à Benoît.

**2. Lui ouvrir l'accès au dépôt (Benoît)**
- Sur github.com, ouvrir le dépôt `n5gjzt44ms-boop/atelier-existant-studio` → **Settings** →
  **Collaborators** → **Add people** → saisir le nom d'utilisateur de Lorine.
- Cela lui donne accès à **ce dépôt seulement**, pas aux autres projets de Benoît.

**3. Accepter l'invitation (Lorine)**
- Elle reçoit un e-mail de GitHub : cliquer **Accept invitation** (ou aller sur github.com, la
  cloche des notifications).

**4. Installer les outils (Lorine)** — tous gratuits, boutons « Suivant » par défaut :
- **Node.js**, version « LTS » : nodejs.org
- **Git** : git-scm.com
- **GitHub CLI** : cli.github.com
- L'application **Claude** (claude.ai/download), connectée avec **son** compte Claude.

**5. Récupérer le Studio (Lorine)**
- Dans l'application Claude, onglet **Code**, ouvrir le dossier **Documents**.
- Écrire à Claude :
  > Connecte-moi à GitHub avec mon compte (gh auth login), puis récupère le dépôt
  > https://github.com/n5gjzt44ms-boop/atelier-existant-studio dans
  > Documents\atelier-existant-studio, règle git avec mon nom pour ce dépôt seulement, et lance
  > npm install. Ensuite, ouvre ce dossier.
- Une page GitHub s'ouvre dans le navigateur : se connecter avec **son** compte GitHub et valider.

**6. Ensuite, à chaque fois**
- Ouvrir Claude Code sur `Documents\atelier-existant-studio` et demander le changement voulu.
- Claude récupère d'abord les dernières modifications (celles de Benoît comprises), fait le
  changement, vérifie, puis publie. Le site se met à jour en 2 à 3 minutes.
- Benoît et Lorine peuvent tous les deux modifier. Pour éviter les conflits : **pas en même temps
  sur la même chose**. En cas de doute, se prévenir.

La conversation de Benoît n'est pas nécessaire : tout le contexte du projet est dans `CLAUDE.md`,
que Claude lit au début de chaque séance.

## 5. (Facultatif) Enregistrer en ligne avec Supabase

Utile pour retrouver les dossiers sur plusieurs appareils et ne plus dépendre du navigateur.
Suivre `GUIDE-SUPABASE.md`, avec un compte Supabase de Lorine uniquement (**jamais** l'organisation
ProgMeca). Le passage en ligne envoie les dossiers et la bibliothèque du navigateur vers ce compte.
