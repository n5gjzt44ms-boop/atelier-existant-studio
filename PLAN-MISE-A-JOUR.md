# Plan de la mise à jour validée par Lorine (décembre 2026)

À faire **en une seule fois**, volet par volet, puis **une seule publication** à la fin (méthode de
`CLAUDE.md` : typecheck, build:static, vérification dans le navigateur, push sur `main`).
Poser les questions au début, pas en cours de route. Répondre en français, avec des mots simples.

Règles qui priment sur tout le reste :
- **Ne jamais modifier les données déjà saisies** sans sauvegarde ; aucune migration destructive
  (`lib/migrate.ts`, `normalizeDossier` idempotent).
- **Les priorités (P1/P2/P3) ne changent jamais toutes seules** : on signale, l'utilisatrice décide.
- Dépôt public : aucun nom de client ni aucune donnée personnelle dans le code ou les commits.
- Bibliothèque : ne pas modifier les entrées déjà livrées ; passer par un **nouveau lot** de
  `LOTS_ENRICHISSEMENT`, et garder les anciens noms comme `alias` pour que les dossiers existants
  retrouvent leur désordre type.
- Déjà en ligne (13/12, à conserver) : `lib/trous.ts` (retrait des « … » non remplis), message de
  « Ajouter à ma bibliothèque », bouton « Vérifier l'orthographe » visible.

Constat de départ : un diagnostic structurel de 5 caves fait **67 pages** ; chaque désordre y est
répété jusqu'à 8 fois (liste partie 6, fiche, préconisations, tableau partie 8, 5 fois en synthèse),
avec 12 lignes « Urgent » à la suite : c'est long et inquiétant pour le client. Objectif : ~32 pages.

---

## Volet 1 — Un rapport plus court et rassurant

1. **Synthèse regroupée par type de désordre** avec la liste des zones (« Soupirail ouvert — 4 caves :
   mise en place d'une ventilation adaptée » au lieu de 4 lignes). À appliquer dans `lib/narrative.ts`
   (`buildSynthesis`) : « Comprendre l'origine », « Ce qui doit être fait rapidement », « Par où
   commencer » (d'abord / ensuite / enfin), « Avant de lancer les travaux », « Entretien ».
2. **« Entretien et surveillance »** : seulement de l'entretien et de la surveillance, plus de travaux
   (aujourd'hui des P3 comme le déjointoiement y sont recopiés).
3. **Familles justes** : la corrosion d'aciers ne doit plus apparaître sous « Les mouvements de la
   structure ».
4. **Une seule liste des désordres** dans le rapport (partie 6 ou tableau récapitulatif partie 8, au
   choix de l'utilisatrice) au lieu de deux.
5. **Masquer automatiquement les parties vides** (ex. « Diagnostic général » qui ne contient qu'une ligne).
6. **Mise en page compacte** : deux fiches courtes sur une même page au lieu d'une page à moitié
   blanche par fiche (`ReportPreview.tsx`, `lib/pagination.ts`, `lib/pagesApercu.ts` : garder le
   même découpage aperçu / PDF).
7. Colonne des numéros élargie : « D-020 » ne doit plus être coupé sur deux lignes.

## Volet 2 — Rédiger plus vite (« tout est proposé, on barre »)

1. **Fiche « à barrer »** : quand un désordre type remplit une fiche, toutes ses variantes de constat,
   d'analyse et de préconisation sont proposées ; chaque ligne a un ✕ (barrer / remettre). Ce qui
   reste forme le texte final.
2. **Choix « (a / b / c) » → étiquettes** cliquables à écarter ; quand il n'en reste qu'une, elle
   s'intègre au texte sans parenthèses. Adapter `lib/trous.ts` : ne plus supprimer les listes de
   choix, seulement les mesures non remplies (« sur … m² »).
3. **Toutes les préconisations** de la bibliothèque pour ce désordre sont proposées (aujourd'hui
   3 au maximum en mode diagnostic).
4. Les fiches synchronisées entre zones restent synchronisées : on barre une seule fois.

## Volet 3 — Relire sans rien oublier

1. Page **« Relecture avant envoi »** : une liste unique, chaque ligne ouvre l'endroit concerné :
   fiches sans texte, préconisations sans texte, « … » restants, fiches non relues, fiches
   « À qualifier », hypothèse à vérifier sans précision, synthèse ou conclusion vide.
2. **Incohérences signalées** (jamais corrigées seules) : « Urgent » alors que l'analyse dit « rien à
   signaler / à surveiller » ; même désordre avec des priorités différentes selon les zones ; solution
   « sans délai » non marquée recommandée.
3. **Noms proches à unifier** signalés (« Enduit fissuré » / « Fissure sur enduit », « Corrosion
   d'aciers » / « Éléments métalliques … corrosion », « Décollement d'enduit » / « … et fissures »).
4. Bouton **« Vérifier l'orthographe de tout le dossier »** en un clic (LanguageTool, `lib/orthographe.ts`,
   en respectant sa limite de requêtes : regrouper les textes, file d'attente).

## Volet 4 — Une bibliothèque qui s'enrichit

1. **Refonte** : ~34 désordres larges au lieu de 108, chacun avec 3 à 6 préconisations variées
   (liste ci-dessous). Chaque désordre contient les variantes de constat/analyse à barrer.
   Les anciens types deviennent des `alias` du nouveau.
2. **Relire, corriger et améliorer tous les textes existants** (orthographe, accords, ponctuation),
   dans le style de référence `lib/biblio2026c.ts` : « Nous avons relevé… », « Nous préconisons… »,
   listes à tirets.
3. **Nouveaux sujets** marqués *(nouveau)* ci-dessous : à rédiger.
4. **Fusionner deux désordres** de sa bibliothèque depuis la page Bibliothèque (textes des deux
   gardés comme variantes à barrer).
5. **« Exporter ma bibliothèque seule »** : petit fichier JSON sans photos ni dossiers (pour l'envoyer
   à Claude et intégrer ensuite ses propres désordres).

### Bibliothèque proposée

### Eau et humidité

- **Remontées capillaires** — regroupe : Frange humide en pied de mur, salpêtre, sol extérieur rehaussé, dallage béton sur terre-plein
  - Préconisations : Abaissement du sol extérieur contre le mur ; Tranchée drainante périphérique ; Sol drainant à la chaux (hérisson de pierres ventilé) *(nouveau)* ; Caniveau ou trottoir perméable en pied de façade *(nouveau)* ; Dépose du dallage béton et sol perméable ; Enduit chaux respirant en pied de mur
- **Infiltrations** — regroupe : Toiture, pluie battante en façade, suintement, fuite de canalisation
  - Préconisations : Mise hors d’eau rapide ; Recherche de fuite et réparation du réseau ; Reprise des solins et de la zinguerie ; Badigeon ou enduit de protection à la chaux ; Contrôle par temps de pluie avec relevé d’humidité *(nouveau)*
- **Eaux pluviales mal évacuées** — regroupe : Rejet au pied du mur, gouttière percée, pente du sol vers la façade
  - Préconisations : Raccordement des descentes au réseau ; Reprise des pentes du sol ; Puits d’infiltration à distance du bâti *(nouveau)* ; Récupération des eaux de pluie (cuve) *(nouveau)* ; Regard de visite en pied de descente *(nouveau)*
- **Cave humide et mal ventilée** — regroupe : Soupirail obstrué, ouvert ou absent, cuvelage étanche, stockage contre les murs
  - Préconisations : Réouverture des soupiraux et ventilation traversante ; Soupirail avec grille anti-nuisibles et volet réglable *(nouveau)* ; Ventilation mécanique de cave (extracteur hygroréglable) *(nouveau)* ; Sol de cave drainant (gravier ou chaux, sans béton) *(nouveau)* ; Dépose du cuvelage ou du revêtement étanche ; Rangement à distance des murs, sur support
- **Efflorescences et sels** — regroupe : Salpêtre, crypto-efflorescences, pierre qui se désagrège
  - Préconisations : Brossage à sec après traitement de la source d’eau ; Dessalement par compresses ; Enduit sacrificiel à la chaux ; Analyse des sels avant dessalement *(nouveau)*
- **Condensation et moisissures** — regroupe : Taches noires, buée, odeur de renfermé, doublage étanche
  - Préconisations : Ventilation mécanique hygroréglable ; Ventilation par insufflation (VMI) *(nouveau)* ; VMC double flux *(nouveau)* ; Dépose du doublage étanche et isolant respirant ; Correction des ponts thermiques *(nouveau)*
- **Couverture et zinguerie défaillantes** — regroupe : Tuiles ou ardoises cassées, faîtage, rives, solins, noues, mousses
  - Préconisations : Révision et remplacement des éléments cassés ; Reprise des solins et des noues ; Démoussage doux sans haute pression ; Réfection complète de la couverture ; Écran de sous-toiture respirant (HPV) *(nouveau)*
- **Appuis et rejets d’eau** — regroupe : Appui sans pente ni goutte d’eau, bandeau qui retient l’eau
  - Préconisations : Reprise de la pente et création d’une goutte d’eau ; Bavette en zinc ou en plomb *(nouveau)* ; Couvertine sur bandeau et corniche *(nouveau)*

### Fissures et structure

- **Fissures dans la maçonnerie** — regroupe : Verticale, en escalier, horizontale, lézarde, jonction de murs, matériaux différents
  - Préconisations : Pose de témoins et suivi ; Suivi par fissuromètre ou jauges *(nouveau)* ; Regarnissage des fissures à la chaux ; Agrafage inox ; Couture ou harpage de la maçonnerie ; Injection de coulis de chaux *(nouveau)*
- **Mouvements des fondations** — regroupe : Tassement différentiel, argiles, fondation affouillée ou déchaussée
  - Préconisations : Étude géotechnique (G5) ; Rechaussement des fondations ; Gestion de l’eau autour du bâti (trottoir perméable, drainage) *(nouveau)* ; Éloignement ou gestion des arbres proches *(nouveau)* ; Reprise en sous-œuvre localisée
- **Murs déversés ou bombés** — regroupe : Dévers, ventre, dédoublement du parement, mur de soutènement
  - Préconisations : Suivi de l’aplomb ; Tirants et ancres ; Contrefort ; Injection de coulis de chaux ; Démontage et remontage partiel
- **Ouvertures : linteaux, arcs et appuis** — regroupe : Linteau dégradé, clé qui descend, absence de sommier, trou sans reprise
  - Préconisations : Reprise structurelle de l’ouverture ; Arc de décharge ; Création d’un sommier ; Linteau mixte bois et acier *(nouveau)* ; Étaiement provisoire
- **Percements et modifications** — regroupe : Percement récent, entrait supprimé, mesure conservatoire inadaptée
  - Préconisations : Étude par un bureau d’études structure ; Renforcement ou rétablissement de l’élément supprimé ; Étaiement provisoire ; Note de calcul avant tout nouveau percement *(nouveau)*
- **Voûtes et planchers de cave** — regroupe : Poussée de voûte, voûtains fissurés, plancher haut de cave dégradé
  - Préconisations : Étaiement immédiat ; Rejointoiement et calage des voûtes ; Tirant de voûte ; Remplacement des poutrelles et voûtains
- **Planchers déformés** — regroupe : Flèche, souplesse, fente de poutre ou de solive
  - Préconisations : Moisage ou renfort des solives ; Remplacement des solives atteintes ; Étaiement provisoire ; Allègement des charges (stockage, cloisons) *(nouveau)*
- **Éléments métalliques corrodés** — regroupe : Poutrelles, tirants, scellements éclatés, garde-corps descellé
  - Préconisations : Étaiement sans délai si la tenue est en cause ; Dégagement, brossage et passivation ; Remplacement par de l’inox ; Dépose des scellements au ciment ; Protection anticorrosion et suivi *(nouveau)*
- **Maçonnerie désorganisée ou écrasée** — regroupe : Écrasement sous charge, appareillage défait, pierres fendues
  - Préconisations : Remaillage par petites parties ; Reprise ponctuelle à la chaux ; Répartiteur de charge sous appui *(nouveau)*

### Pierre, joints et enduits

- **Altération de la pierre** — regroupe : Desquamation, exfoliation, alvéolisation, pulvérulence, écaillage, gel
  - Préconisations : Surveillance ; Ragréage au mortier de chaux de restauration ; Remplacement des pierres trop altérées ; Greffe ou incrustation de pierre *(nouveau)* ; Badigeon protecteur à la chaux *(nouveau)*
- **Joints au ciment et reprises inadaptées** — regroupe : Joints ciment, ragréage au ciment, joints dégarnis
  - Préconisations : Dégarnissage soigné des joints ; Rejointoiement à la chaux ; Purge des reprises au ciment ; Rejointoiement à pierre vue *(nouveau)*
- **Enduit dégradé** — regroupe : Décollement, fissures, faïençage, enduit ciment avec risque de chute
  - Préconisations : Purge des parties décollées ; Enduit chaux en trois couches ; Enduit chaux-chanvre correcteur thermique *(nouveau)* ; Enduit terre à l’intérieur *(nouveau)* ; Mise en sécurité (filet ou purge immédiate)
- **Revêtements étanches** — regroupe : Peinture filmogène, pliolite, revêtement plastique
  - Préconisations : Décapage doux ; Peinture minérale au silicate *(nouveau)* ; Badigeon de chaux
- **Salissures et colonisation** — regroupe : Croûte noire, coulures, mousses, végétation, fientes, graffitis
  - Préconisations : Nettoyage doux par nébulisation ; Gommage basse pression *(nouveau)* ; Dévégétalisation et rejointoiement ; Dispositif anti-pigeons *(nouveau)* ; Protection anti-graffiti sacrificielle *(nouveau)*
- **Éléments saillants dégradés** — regroupe : Corniches, bandeaux, chaperons, têtes de mur
  - Préconisations : Purge des éléments instables ; Ragréage ou remplacement de pierre ; Couvertine en zinc ou en plomb *(nouveau)*
- **Soubassement dégradé** — regroupe : Manque de matière, érosion du pied de mur en terre
  - Préconisations : Rechaussement du pied de mur ; Enduit de soubassement sacrificiel *(nouveau)* ; Gestion des eaux en pied de mur

### Bois

- **Bois attaqués** — regroupe : Insectes à larves, champignons, mérule, termites
  - Préconisations : Diagnostic parasitaire ; Traitement curatif ; Purge et remplacement des bois atteints ; Assèchement et suivi de la mérule *(nouveau)*
- **Charpente déformée ou désassemblée** — regroupe : Déformation, assemblage déboîté ou rompu
  - Préconisations : Révision des assemblages ; Moisage ou renfort ; Remplacement à l’identique en chêne *(nouveau)*
- **Pan de bois et torchis** — regroupe : Pièces pourries, remplissage fissuré ou manquant
  - Préconisations : Remplacement des pièces ; Torchis neuf ; Remplissage chaux-chanvre *(nouveau)*
- **Pieds de poteaux et sablières** — regroupe : Pourriture en pied, contact avec le sol
  - Préconisations : Prothèse bois ; Relevage et isolation du sol ; Socle en pierre sous poteau *(nouveau)*

### Confort et équipements

- **Isolation absente ou inadaptée** — regroupe : Parois non isolées, isolant étanche (polystyrène, mousse)
  - Préconisations : Isolation des combles ; Isolation chaux-chanvre *(nouveau)* ; Panneaux de fibre de bois *(nouveau)* ; Liège expansé *(nouveau)* ; Dépose des isolants étanches
- **Menuiseries vétustes** — regroupe : Bois dégradé, simple vitrage, jeu, absence de joints
  - Préconisations : Restauration des menuiseries ; Survitrage ou double fenêtre *(nouveau)* ; Remplacement à l’identique
- **Cheminées et conduits** — regroupe : Suie, bistre, conduit non conforme, souche dégradée
  - Préconisations : Ramonage et inspection ; Tubage ou chemisage *(nouveau)* ; Chapeau de souche *(nouveau)*
- **Réseaux et installations** — regroupe : Électricité vétuste, réseaux traversant les murs
  - Préconisations : Diagnostic électrique ; Mise en sécurité ; Rebouchage des traversées à la chaux
- **Observation impossible et encombrement** — regroupe : Stockages contre les murs, zones masquées, éclairage limité
  - Préconisations : Désencombrement avant travaux ; Visite complémentaire ; Sondages ciblés
- **Nuisibles et volatiles** — regroupe : Pigeons, rongeurs, nids
  - Préconisations : Grillage des accès ; Nettoyage et désinfection ; Dispositif d’effarouchement *(nouveau)*

## Volet 5 — Le dossier en cours, amélioré sans tout refaire

Bouton **« Dupliquer et améliorer »** sur un dossier :
- crée une **copie** (indice suivant) ; **l'original n'est jamais modifié** ;
- dans la copie : types renommés vers les nouveaux noms unifiés (via les alias) ; fautes
  récurrentes corrigées ; fiches vides pré-remplies depuis la bibliothèque et marquées « à relire » ;
  toutes les préconisations de la nouvelle bibliothèque proposées, à barrer ;
- photos, zones, textes personnels et **priorités conservés** ;
- les incohérences sont seulement signalées dans « Relecture avant envoi ».

Fautes récurrentes relevées dans les textes de l'utilisatrice (à corriger dans la copie et dans la
bibliothèque) : « qu'aucunes infiltrations d'eau n'est possibles » → « qu'aucune infiltration d'eau
n'est possible » ; « Aucuns désordres n'est a signaler » → « Aucun désordre n'est à signaler » ;
« Aucunes traces … n'a été observée » → « Aucune trace … n'a été observée » ; « Observations
impossible » → « Observation impossible » ; « présentants » → « présentant » ; « Elements » →
« Éléments » ; « adgaçeant » → « adjacents » ; « empechés » → « empêchés » ; « dû au manque » →
« due au manque » ; « celon » → « selon » ; « pérénité / péréniser » → « pérennité / pérenniser » ;
« fuîte » → « fuite » ; « brésentes » → « présentes » ; « rejointement » → « rejointoiement ».

---

À la fin : mettre à jour `CLAUDE.md` (journal, repères dans le code) et supprimer ce fichier ou le
marquer « fait ».
