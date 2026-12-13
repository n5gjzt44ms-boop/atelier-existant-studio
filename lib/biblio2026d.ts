/**
 * Refonte de la bibliothèque (décembre 2026) : 34 désordres « larges » au lieu de 108.
 *
 * Chaque désordre type regroupe plusieurs anciens types (gardés en `alias` : les dossiers existants
 * retrouvent leur désordre type). Ses textes sont écrits « tout est proposé, on barre » : chaque ligne
 * du constat, de l'analyse et des investigations est une variante que l'on garde ou que l'on barre
 * dans la fiche ; les choix « (a / b / c) » deviennent des étiquettes cliquables.
 * Style de référence : textes de Lorine Gratadour (biblio2026c.ts) — « Nous avons relevé… »,
 * « Nous préconisons… », listes à tirets. Priorités : P1 Urgent, P2 À court terme, P3 À moyen terme.
 */
import type { DesordreTemplate } from './templates';
import type { PreconisationType } from './preconisations';

export const LOT_BIBLIO_D = 'biblio-2026-12d-refonte';
const VERIF = '\nHypothèse à vérifier par investigation spécifique.';

type Fam = DesordreTemplate['famille'];
interface Preco { id: string; titre: string; texte: string; lots?: string[]; categorie?: string }
interface Def {
  type: string; famille: Fam; element: string; priorite: DesordreTemplate['priorite']; lots: string[]; unite: string;
  alias: string[]; constat: string; analyse: string; investigations: string; precos: Preco[]; prixId?: string; categorie?: string;
}

/* ═════════════════════════════ Eau et humidité ═════════════════════════════ */
const EAU: Def[] = [
  {
    type: 'Remontées capillaires', famille: 'Eau & humidité', element: 'Mur', priorite: 'P2', lots: ['Terrassier', 'Façadier', 'Maçon – tailleur de pierre'], unite: 'mètre linéaire', prixId: 'drain',
    alias: ['Sol extérieur rehaussé contre le mur', 'Dallage béton intérieur sur terre-plein'],
    constat: `Nous avons relevé une frange humide en pied de mur, d’une hauteur (régulière / variable selon les zones).
- Traces de salpêtre (efflorescences blanches) en partie basse,
- Enduit qui se décolle ou se désagrège en pied de mur,
- Pierres et joints pulvérulents sur la hauteur de la frange humide,
- Sol extérieur plus haut que le sol intérieur, au contact du mur,
- Revêtement étanche contre le mur (trottoir béton / enrobé / dallage béton intérieur).`,
    analyse: `L’eau du sol remonte dans la maçonnerie par capillarité et s’évapore en pied de mur, où elle dépose ses sels.
Le sol rehaussé ou le revêtement étanche contre le mur empêche l’évaporation : l’humidité monte plus haut dans la maçonnerie.
Le dallage béton posé sur terre-plein renvoie l’humidité du sol vers les murs, qui deviennent la seule surface d’évaporation.` + VERIF,
    investigations: `Mesures d’humidité dans l’épaisseur du mur à plusieurs hauteurs.
Sondage en pied de mur pour connaître la profondeur de la fondation et la nature du sol.
Relevé des niveaux du sol extérieur et du sol intérieur.`,
    precos: [
      { id: 'r26-capi-abaissement', titre: 'Abaissement du sol extérieur contre le mur', lots: ['Terrassier'], texte: `Nous préconisons l’abaissement du sol extérieur contre le mur :
- Décaissement des terres au contact de la maçonnerie, jusqu’au niveau du sol intérieur ou en dessous,
- Reprise des pentes pour éloigner l’eau du pied de mur,
- Remplissage par un matériau drainant (gravier) en bande de 50 cm minimum le long de la façade.` },
      { id: 'r26-capi-tranchee', titre: 'Tranchée drainante périphérique', lots: ['Terrassier'], texte: `Nous préconisons la réalisation d’une tranchée drainante le long des murs concernés :
- Tranchée à 50 cm au moins de la fondation, sans la déchausser,
- Drain posé sur un lit de gravier, avec une pente continue vers un exutoire,
- Géotextile et remplissage en gravier, surface laissée perméable,
- Regard de visite pour l’entretien du drain.` },
      { id: 'r26-capi-herisson', titre: 'Sol drainant à la chaux (hérisson de pierres ventilé)', lots: ['Maçon – tailleur de pierre'], texte: `Nous préconisons le remplacement du sol intérieur par un sol drainant et respirant :
- Dépose du revêtement existant et décaissement,
- Hérisson de pierres sèches, ventilé si possible par des drains reliés à l’extérieur,
- Chape ou dallage à la chaux (ou chaux-chanvre), sans film plastique,
- Finition perméable à la vapeur d’eau (terre cuite, pierre, carreaux posés à la chaux).` },
      { id: 'r26-capi-caniveau', titre: 'Caniveau ou trottoir perméable en pied de façade', lots: ['Terrassier'], texte: `Nous préconisons la création d’un trottoir perméable ou d’un caniveau en pied de façade :
- Dépose du revêtement étanche collé au mur,
- Bande de gravier ou pavés posés sur sable, avec une pente éloignant l’eau du bâtiment,
- Le cas échéant, caniveau à distance du mur pour recueillir les eaux de ruissellement.` },
      { id: 'r26-capi-dallage', titre: 'Dépose du dallage béton et sol perméable', lots: ['Maçon – tailleur de pierre'], texte: `Nous préconisons la dépose du dallage béton sur terre-plein, qui renvoie l’humidité vers les murs, et son remplacement par un sol perméable (hérisson ventilé et dallage à la chaux).
Un temps de séchage des murs est à prévoir avant toute finition.` },
      { id: 'r26-capi-enduit', titre: 'Enduit chaux respirant en pied de mur', lots: ['Façadier'], texte: `Nous préconisons, une fois la cause traitée :
- Piquage des enduits et joints ciment en pied de mur,
- Temps de séchage de la maçonnerie,
- Enduit à la chaux naturelle en trois couches, perméable à la vapeur d’eau (enduit sacrificiel si des sels sont présents).` },
    ],
  },
  {
    type: 'Infiltrations', famille: 'Eau & humidité', element: 'Mur', priorite: 'P1', lots: ['Couvreur-zingueur', 'Plombier', 'Façadier'], unite: 'forfait', prixId: 'couv-revision',
    alias: ['Infiltration', 'Infiltration par la façade (pluie battante)', 'Infiltration / Suintement'],
    constat: `Nous avons relevé des traces d’humidité localisées (coulures, auréoles, mousses) (sous la toiture / sous une gouttière / sous un appui de fenêtre / autour d’une canalisation / sur la façade exposée aux pluies).
- Suintement d’eau visible le long de la maçonnerie,
- Enduit cloqué ou décollé autour de la zone humide,
- Taches plus marquées après la pluie,
- Présence d’eau autour des éléments de plomberie.`,
    analyse: `Les traces sont localisées sous un point de rupture : il s’agit d’une infiltration d’eau liée à un défaut d’étanchéité.
La façade exposée aux pluies battantes reçoit plus d’eau qu’elle ne peut en évacuer, notamment au droit des joints creux et des fissures.
Une fuite de canalisation apporte de l’eau en continu dans la maçonnerie.
L’infiltration est active et susceptible d’aggraver rapidement l’état du bâtiment.` + VERIF,
    investigations: `Contrôle par temps de pluie, avec relevé d’humidité.
Inspection rapprochée de la couverture et des évacuations d’eaux pluviales.
Recherche de fuite sur les canalisations, puis remise en état.`,
    precos: [
      { id: 'r26-inf-hors-eau', titre: 'Mise hors d’eau rapide', lots: ['Couvreur-zingueur'], texte: `Nous préconisons la mise hors d’eau rapide :
- Réparation ou remplacement de l’élément défaillant (gouttière, solin, chéneau, appui de fenêtre),
- Bâchage provisoire si la réparation ne peut pas être faite rapidement,
- Séchage de la maçonnerie avant toute reprise d’enduit ou de finition.` },
      { id: 'r26-inf-fuite', titre: 'Recherche de fuite et réparation du réseau', lots: ['Plombier'], texte: `Nous préconisons la recherche de fuite sur les réseaux d’eau et d’évacuation (passage caméra, mise en pression), puis la réparation ou le remplacement des tronçons défaillants.
Les parements dégradés seront repris à la chaux après séchage.` },
      { id: 'r26-inf-solins', titre: 'Reprise des solins et de la zinguerie', lots: ['Couvreur-zingueur'], texte: `Nous préconisons la reprise des solins, noues et raccords de zinguerie :
- Dépose des solins au ciment fissurés ou décollés,
- Pose de bandes de solin et de noquets en zinc ou en plomb,
- Vérification des raccords avec les souches et les murs en héberge.` },
      { id: 'r26-inf-badigeon', titre: 'Badigeon ou enduit de protection à la chaux', lots: ['Façadier'], texte: `Nous préconisons la protection de la façade exposée aux pluies battantes :
- Rejointoiement des joints creux à la chaux,
- Badigeon de chaux ou enduit à la chaux, qui protège la maçonnerie tout en la laissant sécher.` },
      { id: 'r26-inf-controle', titre: 'Contrôle par temps de pluie avec relevé d’humidité', lots: ['Diagnostiqueur'], texte: `Nous préconisons un contrôle par temps de pluie, avec relevé d’humidité de la maçonnerie, afin de localiser précisément l’entrée d’eau avant d’engager les réparations.` },
    ],
  },
  {
    type: 'Eaux pluviales mal évacuées', famille: 'Eau & humidité', element: 'Gouttière / descente', priorite: 'P1', lots: ['Couvreur-zingueur', 'Terrassier'], unite: 'forfait', prixId: 'gouttiere',
    alias: ['Eaux pluviales rejetées au pied du mur', 'Dallage extérieur irrégulier et instable'],
    constat: `Nous avons relevé une mauvaise évacuation des eaux pluviales :
- Descente d’eau pluviale rejetant directement au pied du mur,
- Gouttière ou descente percée, déboîtée ou obstruée,
- Sol extérieur en pente vers la façade,
- Dallage extérieur irrégulier, avec des zones où l’eau stagne,
- Traces de rejaillissement et mousses en pied de façade.`,
    analyse: `Les eaux de toiture sont concentrées au pied du mur : elles humidifient la maçonnerie et le sol de fondation.
Ces apports d’eau répétés aggravent les remontées capillaires et peuvent, sur sol argileux, provoquer des mouvements de la fondation.` + VERIF,
    investigations: `Vérification du réseau d’eaux pluviales (regards, branchements, passage caméra).
Relevé des pentes du sol autour du bâtiment.`,
    precos: [
      { id: 'r26-ep-raccordement', titre: 'Raccordement des descentes au réseau', lots: ['Couvreur-zingueur', 'Terrassier'], texte: `Nous préconisons la réfection des évacuations d’eaux pluviales :
- Réparation ou remplacement des gouttières et descentes défaillantes,
- Raccordement des descentes à un réseau d’évacuation éloignant l’eau du pied des murs.` },
      { id: 'r26-ep-pentes', titre: 'Reprise des pentes du sol', lots: ['Terrassier'], texte: `Nous préconisons la reprise des pentes du sol autour du bâtiment, pour que l’eau s’éloigne de la façade (pente de 2 % minimum sur 1 à 2 m), avec un revêtement perméable en pied de mur.` },
      { id: 'r26-ep-puits', titre: 'Puits d’infiltration à distance du bâti', lots: ['Terrassier'], texte: `En l’absence de réseau, nous préconisons la création d’un puits d’infiltration à distance du bâti (au moins 5 m, selon la nature du sol), alimenté par les descentes d’eaux pluviales.` },
      { id: 'r26-ep-cuve', titre: 'Récupération des eaux de pluie (cuve)', lots: ['Plombier'], texte: `Nous proposons la récupération des eaux de pluie dans une cuve (aérienne ou enterrée), avec un trop-plein raccordé au réseau ou à un puits d’infiltration éloigné du bâti.` },
      { id: 'r26-ep-regard', titre: 'Regard de visite en pied de descente', lots: ['Terrassier'], texte: `Nous préconisons la pose d’un regard de visite en pied de chaque descente, pour contrôler et nettoyer facilement le réseau.` },
    ],
  },
  {
    type: 'Cave humide et mal ventilée', famille: 'Eau & humidité', element: 'Cave', priorite: 'P2', lots: ['Chauffagiste – ventilation', 'Maçon – tailleur de pierre'], unite: 'forfait',
    alias: ['Cave ou sous-sol humide', 'Ventilation de cave insuffisante, soupiraux obstrués', 'Cuvelage ou revêtement étanche en cave', 'Soupirail obstrué', 'Soupirail ouvert sur l’extérieur (risque d’infiltration)', 'Soupirail ouvert sur l\'extérieur (risque d\'infiltration)', 'Infiltration au niveau du soupirail'],
    constat: `Nous avons relevé une cave humide et peu ventilée :
- Soupirail (obstrué / absent / ouvert sur l’extérieur, laissant entrer les intempéries),
- Odeur de renfermé et air humide,
- Traces d’humidité localisées (coulures, auréoles, mousses) sous le soupirail,
- Revêtement étanche sur les murs ou le sol (cuvelage / enduit ciment / dalle béton),
- Stockages posés contre les murs.`,
    analyse: `Le manque d’aération empêche l’humidité de la cave de s’évacuer : elle se condense sur les parois froides et dégrade les maçonneries, les bois et les éléments métalliques.
Un soupirail ouvert laisse entrer la pluie et les nuisibles ; un soupirail obstrué supprime la ventilation naturelle de la cave.
Le cuvelage ou l’enduit ciment enferme l’humidité dans les murs, qui se dégradent derrière le revêtement.` + VERIF,
    investigations: `Vérification de l’état des matériaux voisins (bois, pierre, mortier) exposés à l’humidité.
Contrôle qu’aucune infiltration d’eau n’est possible au droit des soupiraux.
Mesures d’humidité de l’air et des parois sur plusieurs saisons.`,
    precos: [
      { id: 'r26-cave-soupiraux', titre: 'Réouverture des soupiraux et ventilation traversante', lots: ['Maçon – tailleur de pierre'], texte: `Nous préconisons le rétablissement d’une ventilation naturelle traversante :
- Réouverture des soupiraux obstrués,
- Création d’entrées et de sorties d’air sur deux façades opposées si possible,
- Maintien des soupiraux dégagés (aucun stockage devant).` },
      { id: 'r26-cave-grille', titre: 'Soupirail avec grille anti-nuisibles et volet réglable', lots: ['Serrurier-métallier'], texte: `Nous préconisons la mise en place d’un soupirail adapté :
- Grille anti-nuisibles (maille fine, inox ou acier galvanisé),
- Volet réglable permettant de réduire l’ouverture en cas de gel ou de pluie battante,
- Appui avec une pente vers l’extérieur pour éviter les entrées d’eau.` },
      { id: 'r26-cave-extracteur', titre: 'Ventilation mécanique de cave (extracteur hygroréglable)', lots: ['Chauffagiste – ventilation'], texte: `Si la ventilation naturelle ne suffit pas, nous préconisons la pose d’un extracteur hygroréglable : il se met en marche lorsque l’humidité de la cave dépasse un seuil réglé, avec une entrée d’air à l’opposé.` },
      { id: 'r26-cave-sol', titre: 'Sol de cave drainant (gravier ou chaux, sans béton)', lots: ['Maçon – tailleur de pierre'], texte: `Nous préconisons un sol de cave drainant :
- Dépose de la dalle béton éventuelle,
- Sol en terre battue, gravier ou dallage posé à la chaux, qui laisse l’humidité s’évaporer sans la renvoyer dans les murs.` },
      { id: 'r26-cave-cuvelage', titre: 'Dépose du cuvelage ou du revêtement étanche', lots: ['Maçon – tailleur de pierre', 'Façadier'], texte: `Nous préconisons la dépose du cuvelage, de l’enduit ciment ou de la peinture étanche des murs de la cave, puis :
- Vérification de l’état des pierres et des joints,
- Rejointoiement à la chaux,
- Ventilation de la cave pour permettre le séchage.` },
      { id: 'r26-cave-rangement', titre: 'Rangement à distance des murs, sur support', lots: ['Agent de nettoyage'], texte: `Nous préconisons le rangement des stockages à distance des murs (10 cm au moins), sur des supports ou étagères, pour laisser l’air circuler le long des parois.` },
    ],
  },
  {
    type: 'Efflorescences et sels', famille: 'Eau & humidité', element: 'Mur', priorite: 'P3', lots: ['Maçon – tailleur de pierre', 'Façadier'], unite: 'm²',
    alias: ['Efflorescences / sels'],
    constat: `Nous avons relevé la présence de sels en surface de la maçonnerie :
- Efflorescences blanches et poudreuses (salpêtre) sur certaines zones,
- Pierre qui se désagrège en surface (crypto-efflorescences),
- Enduit et peinture qui cloquent et se détachent,
- Taches plus marquées en partie basse des murs.`,
    analyse: `L’eau chargée en sels minéraux migre dans le mur et cristallise en surface ; la pression de cristallisation désagrège la pierre et les joints.
Il s’agit d’un symptôme : la source d’humidité est à traiter en premier.`,
    investigations: `Contrôle des apports d’eau (remontées capillaires, infiltrations, fuites).
Analyse des sels (nature et concentration) avant dessalement.`,
    precos: [
      { id: 'r26-sels-brossage', titre: 'Brossage à sec après traitement de la source d’eau', lots: ['Maçon – tailleur de pierre'], texte: `Nous préconisons, après traitement de la source d’humidité, un brossage à sec des efflorescences (brosse douce, sans eau), à renouveler tant que les sels réapparaissent.` },
      { id: 'r26-sels-compresses', titre: 'Dessalement par compresses', lots: ['Maçon – tailleur de pierre'], texte: `Nous préconisons le dessalement des maçonneries :
- Application de compresses (pâte de cellulose ou argile) sur les zones atteintes,
- Renouvellement des compresses jusqu’à la baisse des sels,
- Contrôle de la teneur en sels avant la reprise des enduits.` },
      { id: 'r26-sels-sacrificiel', titre: 'Enduit sacrificiel à la chaux', lots: ['Façadier'], texte: `Nous préconisons la réalisation d’un enduit sacrificiel à la chaux : très poreux, il attire les sels et les fixe à sa surface, protégeant la pierre. Il est remplacé lorsqu’il est trop chargé.` },
      { id: 'r26-sels-analyse', titre: 'Analyse des sels avant dessalement', lots: ['Diagnostiqueur'], texte: `Nous préconisons une analyse des sels (prélèvements en laboratoire) afin d’identifier leur origine (sol, engrais, nitrates, ancien usage agricole) et d’adapter le traitement.` },
    ],
  },
  {
    type: 'Condensation et moisissures', famille: 'Eau & humidité', element: 'Mur', priorite: 'P2', lots: ['Chauffagiste – ventilation', 'Plâtrier-plaquiste'], unite: 'forfait',
    alias: ['Condensation / confinement', 'Moisissures intérieures', 'Doublage intérieur étanche contre mur ancien'],
    constat: `Nous avons relevé des traces de condensation et de moisissures :
- Taches noires dans les angles, derrière les meubles ou en plafond,
- Buée sur les vitrages et ruissellement sur les parois froides,
- Odeur de renfermé,
- Doublage étanche (polystyrène, plaque de plâtre sur film) contre le mur ancien.`,
    analyse: `La vapeur d’eau produite dans le logement n’est pas évacuée : elle se condense sur les parois froides, où les moisissures se développent.
Le doublage étanche bloque la vapeur d’eau dans le mur ancien, qui reste humide derrière le doublage.
Les ponts thermiques (angles, linteaux, tableaux de fenêtre) créent des zones froides où la condensation se concentre.` + VERIF,
    investigations: `Mesures d’humidité de l’air et de température des parois.
Sondage derrière le doublage pour vérifier l’état du mur.`,
    precos: [
      { id: 'r26-cond-hygro', titre: 'Ventilation mécanique hygroréglable', lots: ['Chauffagiste – ventilation'], texte: `Nous préconisons la mise en place d’une ventilation mécanique hygroréglable : entrées d’air dans les pièces sèches, extraction dans les pièces humides (cuisine, salle d’eau), avec un débit qui s’adapte à l’humidité.` },
      { id: 'r26-cond-vmi', titre: 'Ventilation par insufflation (VMI)', lots: ['Chauffagiste – ventilation'], texte: `Nous proposons une ventilation par insufflation : l’air neuf, filtré et légèrement tempéré, est soufflé dans le logement et chasse l’air humide par les sorties d’air. Elle est adaptée aux bâtiments anciens où il est difficile de créer des gaines.` },
      { id: 'r26-cond-double-flux', titre: 'VMC double flux', lots: ['Chauffagiste – ventilation'], texte: `Dans le cadre d’une rénovation globale, nous proposons une ventilation double flux : l’air extrait réchauffe l’air neuf, ce qui limite les pertes de chaleur. Elle demande une bonne étanchéité à l’air et un entretien régulier des filtres.` },
      { id: 'r26-cond-doublage', titre: 'Dépose du doublage étanche et isolant respirant', lots: ['Plâtrier-plaquiste'], texte: `Nous préconisons la dépose du doublage étanche, le séchage du mur, puis une isolation perméable à la vapeur d’eau (enduit chaux-chanvre, panneaux de fibre de bois ou de liège enduits à la chaux).` },
      { id: 'r26-cond-ponts', titre: 'Correction des ponts thermiques', lots: ['Plâtrier-plaquiste'], texte: `Nous préconisons le traitement des ponts thermiques (angles, linteaux, tableaux de fenêtres) par un enduit correcteur thermique (chaux-chanvre) ou un retour d’isolant, pour supprimer les zones froides où l’eau se condense.` },
    ],
  },
  {
    type: 'Couverture et zinguerie défaillantes', famille: 'Eau & humidité', element: 'Couverture', priorite: 'P1', lots: ['Couvreur-zingueur', 'Charpentier'], unite: 'm²', prixId: 'couv-revision',
    alias: ['Tuiles ou ardoises cassées, glissées ou poreuses', 'Faîtage ou rives dégradés', 'Solin ou noue défaillant', 'Couverture envahie de mousses', 'Défaut de ventilation de la sous-toiture', 'Couverture et étanchéité en mauvais état'],
    constat: `Nous avons relevé une couverture en mauvais état :
- (Tuiles / ardoises) cassées, glissées ou manquantes,
- Faîtage et rives dégradés, mortier fissuré ou manquant,
- Solins et noues décollés ou fissurés,
- Mousses et lichens sur une grande partie de la toiture,
- Traces d’infiltration en sous-face (voliges, chevrons, plafond),
- Absence de ventilation de la sous-toiture.`,
    analyse: `La couverture ne joue plus pleinement son rôle d’étanchéité : l’eau atteint la charpente et les murs, qu’elle dégrade.
Les mousses retiennent l’eau sur les tuiles, qui deviennent poreuses et éclatent au gel.
Sans ventilation, l’humidité se condense sous la couverture et attaque les bois.` + VERIF,
    investigations: `Inspection rapprochée de la couverture (nacelle ou cordiste).
Vérification de l’état des bois de charpente sous les zones d’infiltration.`,
    precos: [
      { id: 'r26-couv-revision', titre: 'Révision et remplacement des éléments cassés', lots: ['Couvreur-zingueur'], texte: `Nous préconisons la révision de la couverture :
- Remplacement des tuiles ou ardoises cassées, glissées ou manquantes,
- Repose et fixation des éléments déplacés,
- Vérification des crochets et des liteaux.` },
      { id: 'r26-couv-solins', titre: 'Reprise des solins et des noues', lots: ['Couvreur-zingueur'], texte: `Nous préconisons la reprise des solins et des noues :
- Dépose des solins au ciment,
- Pose de bandes de solin, noquets et noues en zinc ou en plomb,
- Reprise des faîtages et des rives au mortier de chaux.` },
      { id: 'r26-couv-demoussage', titre: 'Démoussage doux sans haute pression', lots: ['Couvreur-zingueur'], texte: `Nous préconisons un démoussage doux de la couverture : brossage manuel et produit anti-mousses adapté, sans nettoyage à haute pression qui abîme les tuiles et force l’eau sous la couverture.` },
      { id: 'r26-couv-refection', titre: 'Réfection complète de la couverture', lots: ['Couvreur-zingueur', 'Charpentier'], texte: `Au vu de l’état général de la couverture, nous préconisons sa réfection complète :
- Dépose de la couverture et vérification de la charpente,
- Remplacement des liteaux et des voliges dégradés,
- Pose d’un écran de sous-toiture respirant,
- Repose en réemployant les tuiles saines, complétées par des tuiles de même aspect.` },
      { id: 'r26-couv-hpv', titre: 'Écran de sous-toiture respirant (HPV)', lots: ['Couvreur-zingueur'], texte: `Nous préconisons, lors de la réfection, la pose d’un écran de sous-toiture hautement perméable à la vapeur d’eau (HPV), avec une ventilation en égout et en faîtage pour assécher les bois.` },
    ],
  },
  {
    type: 'Appuis et rejets d’eau', famille: 'Eau & humidité', element: 'Appui / seuil', priorite: 'P2', lots: ['Maçon – tailleur de pierre', 'Couvreur-zingueur'], unite: 'unité',
    alias: ['Appui de fenêtre sans écoulement correct'],
    constat: `Nous avons relevé un défaut d’écoulement des eaux au niveau des (appuis de fenêtres / bandeaux / seuils) :
- Appui sans pente vers l’extérieur, où l’eau stagne,
- Absence de goutte d’eau (rejingot) sous l’appui,
- Coulures et salissures sous l’appui,
- Pierre de l’appui dégradée ou fissurée.`,
    analyse: `Sans pente ni goutte d’eau, l’eau ruisselle le long de la façade : elle humidifie la maçonnerie sous l’appui et dégrade la pierre.`,
    investigations: `Vérification de la stabilité de la pierre d’appui et de l’état de la maçonnerie en dessous.`,
    precos: [
      { id: 'r26-appui-pente', titre: 'Reprise de la pente et création d’une goutte d’eau', lots: ['Maçon – tailleur de pierre'], texte: `Nous préconisons la reprise des appuis :
- Retaille de la pente vers l’extérieur,
- Création d’une goutte d’eau en sous-face,
- Ragréage au mortier de chaux de restauration ou remplacement de la pierre si elle est trop dégradée.` },
      { id: 'r26-appui-bavette', titre: 'Bavette en zinc ou en plomb', lots: ['Couvreur-zingueur'], texte: `Nous préconisons la pose d’une bavette en zinc ou en plomb sur l’appui, avec un débord et une goutte d’eau, pour protéger la pierre et rejeter l’eau loin de la façade.` },
      { id: 'r26-appui-couvertine', titre: 'Couvertine sur bandeau et corniche', lots: ['Couvreur-zingueur'], texte: `Nous préconisons la pose de couvertines en zinc ou en plomb sur les bandeaux et corniches, avec une pente et une goutte d’eau, pour protéger les pierres en saillie.` },
    ],
  },
];

/* ═════════════════════════════ Fissures et structure ═════════════════════════════ */
const STRUCTURE: Def[] = [
  {
    type: 'Fissures dans la maçonnerie', famille: 'Fissures & structure', element: 'Mur', priorite: 'P2', lots: ['Maçon – tailleur de pierre'], unite: 'mètre linéaire', prixId: 'fissure-regarnissage',
    alias: ['Fissure verticale', 'Fissure diagonale / en escalier', 'Lézarde', 'Décollement à la jonction de murs', 'Fissure entre matériaux de rigidités différentes', 'Fissure sous charge ponctuelle', 'Fissure horizontale en pied de mur en pisé'],
    constat: `Nous avons relevé la présence d’une fissure (verticale / oblique, en escalier / horizontale) au niveau (de la chaîne d’angle / de la jonction entre deux murs / d’une baie / de la tête de mur).
- Fissure traversante, visible des deux côtés du mur,
- Fissure ouverte (lézarde), avec un léger désaffleurement des lèvres,
- Fissure fine, sans désaffleurement des lèvres,
- Fissure à la jonction entre deux matériaux différents,
- Aucune trace d’évolution récente n’a été observée.`,
    analyse: `Une fissure verticale à un angle ou à une jonction traduit le plus souvent un défaut de chaînage ou de harpage, ou un tassement différentiel entre deux parties du bâtiment.
Une fissure en escalier, qui suit les joints, signale un affaissement localisé du sol sous une partie du mur : le sens d’ouverture indique la partie qui descend.
Une fissure entre deux matériaux de rigidités différentes provient de leurs mouvements différents (dilatation, retrait) : elle n’est pas forcément structurelle.
La fissure paraît ancienne et stabilisée.` + VERIF,
    investigations: `Pose de témoins (jauges type Saugnac) et relevés sur 6 à 12 mois pour savoir si la fissure est active.
Vérification des réseaux enterrés, de la végétation proche et du ruissellement.
Étude géotechnique de type G5 si la fissure évolue.`,
    precos: [
      { id: 'r26-fiss-temoins', titre: 'Pose de témoins et suivi', lots: ['Maçon – tailleur de pierre'], texte: `Nous préconisons la pose de témoins sur la fissure et un suivi pendant 6 à 12 mois :
- Témoins en plâtre datés ou jauges de fissure,
- Relevé tous les trois mois, et après un épisode de sécheresse ou de fortes pluies,
- Si une activité est relevée (réouverture des fissures), réalisation d’une mission géotechnique de type G5.` },
      { id: 'r26-fiss-fissurometre', titre: 'Suivi par fissuromètre ou jauges', lots: ['Diagnostiqueur'], texte: `Nous préconisons la mise en place de fissuromètres (jauges type Saugnac ou fissuromètres connectés) afin de mesurer précisément l’évolution de la fissure avant d’engager des travaux de renforcement.` },
      { id: 'r26-fiss-regarnissage', titre: 'Regarnissage des fissures à la chaux', lots: ['Maçon – tailleur de pierre'], texte: `Une fois la fissure stabilisée, nous préconisons :
- Purge de la fissure et des joints dégradés,
- Regarnissage au mortier de chaux (NHL 2 ou NHL 3,5 selon la pierre),
- Remplacement des pierres fendues par des pierres de même nature.
Le calfeutrement au ciment ou à la mousse est proscrit.` },
      { id: 'r26-fiss-agrafes', titre: 'Agrafage inox', lots: ['Maçon – tailleur de pierre'], texte: `Les fissures seront renforcées par :
- Mise en place d’agrafes (inox A4) ;
- Remplissage et scellement ;
- Rejointoiement par un mortier de chaux.` },
      { id: 'r26-fiss-harpage', titre: 'Couture ou harpage de la maçonnerie', lots: ['Maçon – tailleur de pierre'], texte: `Nous préconisons la couture de la fissure par harpage : dépose de pierres de part et d’autre de la fissure et remontage en les croisant, pour relier à nouveau les deux parties du mur.` },
      { id: 'r26-fiss-coulis', titre: 'Injection de coulis de chaux', lots: ['Maçon – tailleur de pierre'], texte: `Nous préconisons l’injection d’un coulis de chaux dans la fissure et les vides du mur, pour redonner de la cohésion à la maçonnerie. Les résines et le ciment sont proscrits.` },
    ],
  },
  {
    type: 'Mouvements des fondations', famille: 'Fissures & structure', element: 'Fondation', priorite: 'P1', lots: ['Géotechnicien', 'Ingénieur structure (BET)', 'Terrassier'], unite: 'forfait',
    alias: ['Tassement différentiel', 'Retrait-gonflement des argiles', 'Fondation affouillée ou déchaussée', 'Mouvement global des maçonneries'],
    constat: `Nous avons relevé des signes de mouvement de la fondation :
- Fissures en escalier qui s’ouvrent vers (le haut / le bas) du mur,
- Portes et fenêtres qui frottent ou se déforment,
- Sol (fissuré / affaissé) au pied du mur,
- Fondation (affouillée / déchaussée) par l’eau ou par des travaux voisins,
- Arbres de grand développement à proximité.`,
    analyse: `Le sol sous une partie du bâtiment ne porte plus de la même manière : la maçonnerie se fissure pour suivre ce mouvement.
Sur un sol argileux, les alternances de sécheresse et de pluie font gonfler puis se rétracter le sol (retrait-gonflement des argiles).
L’eau mal évacuée ou une fuite de réseau lessive le sol sous la fondation.` + VERIF,
    investigations: `Étude géotechnique de type G5 (nature du sol, profondeur des fondations).
Pose de témoins et suivi des fissures sur un cycle de saisons.
Vérification des réseaux enterrés (passage caméra).`,
    precos: [
      { id: 'r26-fond-g5', titre: 'Étude géotechnique (G5)', lots: ['Géotechnicien'], texte: `Nous préconisons la réalisation d’une mission géotechnique de type G5 afin de déterminer si l’origine des désordres est de type géotechnique (nature et comportement du sol, profondeur et état des fondations).` },
      { id: 'r26-fond-rechaussement', titre: 'Rechaussement des fondations', lots: ['Maçon – tailleur de pierre'], texte: `Nous préconisons le rechaussement des fondations affouillées :
- Dégagement par petites passes alternées,
- Remplissage des vides et reprise de la maçonnerie de fondation à la chaux,
- Remblaiement et protection du pied de mur contre le ruissellement.` },
      { id: 'r26-fond-eau', titre: 'Gestion de l’eau autour du bâti (trottoir perméable, drainage)', lots: ['Terrassier'], texte: `Nous préconisons la gestion des eaux autour du bâtiment, pour stabiliser l’humidité du sol de fondation :
- Raccordement des descentes d’eaux pluviales,
- Reprise des pentes du sol,
- Trottoir perméable en pied de façade (ou drainage si l’étude de sol le confirme).` },
      { id: 'r26-fond-arbres', titre: 'Éloignement ou gestion des arbres proches', lots: ['Terrassier'], texte: `Nous préconisons la gestion des arbres proches du bâtiment (distance inférieure à une fois et demie leur hauteur adulte) : taille régulière, ou abattage avec l’avis du géotechnicien (un abattage brutal peut aussi faire gonfler le sol), ou écran anti-racines.` },
      { id: 'r26-fond-sous-oeuvre', titre: 'Reprise en sous-œuvre localisée', lots: ['Ingénieur structure (BET)', 'Maçon – tailleur de pierre'], texte: `Si l’étude géotechnique le justifie, nous préconisons une reprise en sous-œuvre localisée des fondations, dimensionnée par un bureau d’études structure (plots ou longrines par passes alternées).` },
    ],
  },
  {
    type: 'Murs déversés ou bombés', famille: 'Fissures & structure', element: 'Mur', priorite: 'P1', lots: ['Maçon – tailleur de pierre', 'Ingénieur structure (BET)'], unite: 'm²', prixId: 'tirant',
    alias: ['Fissure horizontale / bombement', 'Dédoublement du mur (fissuration interne)', 'Dévers ou faux aplomb d’un mur', 'Mur de soutènement ou de clôture déversé'],
    constat: `Nous avons relevé une déformation du mur :
- Dévers (faux aplomb) visible à l’œil,
- Bombement du parement (« ventre »),
- Fissure horizontale le long du bombement,
- Pierres déplacées ou fendues, joints ouverts,
- Mur (de soutènement / de clôture) incliné vers (la rue / le jardin).`,
    analyse: `Le parement extérieur se décolle probablement du cœur du mur (dédoublement) : la maçonnerie perd sa cohésion et peut se déformer davantage.
Le dévers peut provenir de la poussée d’une charpente sans entrait, d’un plancher mal ancré ou de la poussée des terres derrière un mur de soutènement.
Ce désordre peut mettre en jeu la sécurité (risque de chute de pierres).` + VERIF,
    investigations: `Relevé de verticalité (fil à plomb ou laser) et suivi dans le temps.
Sondage ponctuel pour évaluer la cohésion du cœur de mur.
Examen de la charpente (présence et état des entraits) et des ancrages de planchers.`,
    precos: [
      { id: 'r26-devers-suivi', titre: 'Suivi de l’aplomb', lots: ['Diagnostiqueur'], texte: `Nous préconisons un suivi de l’aplomb du mur (relevés au laser ou au fil à plomb, tous les trois mois) afin de savoir si la déformation évolue.` },
      { id: 'r26-devers-tirants', titre: 'Tirants et ancres', lots: ['Serrurier-métallier', 'Ingénieur structure (BET)'], texte: `Nous préconisons la mise en place de tirants métalliques traversants avec ancres (clés) en façade, dimensionnés par un bureau d’études structure, pour retenir le mur et le relier aux planchers.` },
      { id: 'r26-devers-contrefort', titre: 'Contrefort', lots: ['Maçon – tailleur de pierre'], texte: `Nous préconisons la construction d’un contrefort maçonné (pierre et chaux), fondé et harpé dans le mur existant, pour reprendre la poussée et limiter le dévers.` },
      { id: 'r26-devers-coulis', titre: 'Injection de coulis de chaux', lots: ['Maçon – tailleur de pierre'], texte: `Nous préconisons l’injection d’un coulis de chaux dans les vides du mur, pour relier le parement au cœur de la maçonnerie. Les injections de résine et le béton armé sont proscrits.` },
      { id: 'r26-devers-remontage', titre: 'Démontage et remontage partiel', lots: ['Maçon – tailleur de pierre'], texte: `Au vu de la déformation, nous préconisons le démontage de la partie bombée et son remontage à la chaux, en réemployant les pierres saines et en assurant un bon harpage avec la maçonnerie conservée.` },
    ],
  },
  {
    type: 'Ouvertures : linteaux, arcs et appuis', famille: 'Fissures & structure', element: 'Linteau', priorite: 'P1', lots: ['Maçon – tailleur de pierre', 'Charpentier'], unite: 'unité', prixId: 'linteau',
    alias: ['Linteau dégradé ou non conforme', 'Affaissement de linteau', 'Mouvement des clés d’arc, de linteau ou de voûte', 'Absence de sommier sous appui', 'Trous sans reprises structurelles au sein de la maçonnerie'],
    constat: `Nous avons relevé un désordre au niveau des ouvertures :
- Linteau (bois dégradé / métallique corrodé / en pierre fissuré),
- Fissure en arc au-dessus de la baie,
- Clé (d’arc / de linteau) qui descend, joints ouverts autour,
- Ouverture ou trou percé sans reprise structurelle,
- Absence de sommier sous l’appui d’une poutre.`,
    analyse: `Le linteau ne reprend plus correctement les charges au-dessus de l’ouverture : la maçonnerie s’affaisse et se fissure en arc.
Une ouverture percée sans linteau ni arc de décharge laisse la maçonnerie au-dessus sans appui.
Le glissement des clés signale une décompression de l’arc : les pierres ne sont plus bloquées.` + VERIF,
    investigations: `Purge des revêtements pour vérifier l’état des linteaux sous enduit.
Vérification de la capacité structurelle de l’ouvrage.`,
    precos: [
      { id: 'r26-ouv-reprise', titre: 'Reprise structurelle de l’ouverture', lots: ['Maçon – tailleur de pierre'], texte: `Nous préconisons la reprise structurelle de l’ouverture, adaptée à l’ouvrage actuel (matériaux et dimensions) :
- Étaiement de l’ouverture,
- Purge des éléments dégradés,
- Pose d’un linteau ou d’une plate-bande dimensionnés,
- Reprise des maçonneries environnantes à la chaux.` },
      { id: 'r26-ouv-arc', titre: 'Arc de décharge', lots: ['Maçon – tailleur de pierre'], texte: `Nous préconisons la réalisation d’un arc de décharge au-dessus de l’ouverture, qui reporte les charges sur les jambages et soulage le linteau.` },
      { id: 'r26-ouv-sommier', titre: 'Création d’un sommier', lots: ['Maçon – tailleur de pierre', 'Ingénieur structure (BET)'], texte: `Nous préconisons la mise en place d’un sommier (pierre dure ou béton) sous l’appui de la poutre, pour répartir la charge sur la maçonnerie, avec blocage et recalage des pierres voisines.` },
      { id: 'r26-ouv-mixte', titre: 'Linteau mixte bois et acier', lots: ['Charpentier', 'Serrurier-métallier'], texte: `Nous proposons le remplacement du linteau par un linteau mixte (bois et profil acier protégé), dimensionné par un bureau d’études, qui conserve l’aspect bois tout en assurant la reprise des charges.` },
      { id: 'r26-ouv-etai', titre: 'Étaiement provisoire', lots: ['Maçon – tailleur de pierre'], texte: `Sans délai, nous préconisons l’étaiement provisoire de l’ouverture (étrésillons et étais sur bastaings), en attendant la reprise définitive.` },
    ],
  },
  {
    type: 'Percements et modifications', famille: 'Fissures & structure', element: 'Mur', priorite: 'P1', lots: ['Ingénieur structure (BET)', 'Maçon – tailleur de pierre'], unite: 'forfait',
    alias: ['Percement ou modification structurelle récente', 'Entrait ou pièce de charpente supprimé', 'Mesures conservatoires inadaptées'],
    constat: `Nous avons relevé une modification de la structure d’origine :
- Percement récent dans un mur porteur,
- (Entrait / poteau / jambe de force) supprimé ou coupé,
- Étaiement provisoire en place, incomplet ou sans bastaings,
- Fissures apparues depuis les travaux.`,
    analyse: `La suppression ou la modification d’un élément porteur change le cheminement des charges : les éléments voisins sont surchargés et se déforment.
Les mesures conservatoires en place ne garantissent pas la reprise des charges.` + VERIF,
    investigations: `Recherche des plans et de la date des travaux.
Vérification par un bureau d’études structure de la reprise des charges.`,
    precos: [
      { id: 'r26-perc-bet', titre: 'Étude par un bureau d’études structure', lots: ['Ingénieur structure (BET)'], texte: `Nous préconisons l’intervention d’un bureau d’études structure afin de vérifier la reprise des charges et de dimensionner les renforcements nécessaires.` },
      { id: 'r26-perc-renfort', titre: 'Renforcement ou rétablissement de l’élément supprimé', lots: ['Charpentier', 'Maçon – tailleur de pierre'], texte: `Nous préconisons le rétablissement de l’élément supprimé (entrait, poteau, trumeau) ou un renforcement équivalent, dimensionné suite à la réalisation d’une étude de conception.` },
      { id: 'r26-perc-etai', titre: 'Étaiement provisoire', lots: ['Maçon – tailleur de pierre'], texte: `Sans délai, nous préconisons la mise en place d’une mesure conservatoire provisoire adaptée, tel que :
- Mise en place d’un bastaing haut et d’un bastaing bas,
- Étais en nombre suffisant, réglés et contrôlés régulièrement.` },
      { id: 'r26-perc-calcul', titre: 'Note de calcul avant tout nouveau percement', lots: ['Ingénieur structure (BET)'], texte: `Nous préconisons qu’aucun nouveau percement ne soit réalisé sans note de calcul d’un bureau d’études structure (linteau, appuis, étaiement pendant les travaux).` },
    ],
  },
  {
    type: 'Voûtes et planchers de cave', famille: 'Fissures & structure', element: 'Voûte', priorite: 'P1', lots: ['Maçon – tailleur de pierre', 'Ingénieur structure (BET)'], unite: 'm²',
    alias: ['Poussée de voûte', 'Plancher haut de cave dégradé (poutrelles et voûtains)'],
    constat: `Nous avons relevé un état de dégradation du plancher haut de cave :
- Voûte (fissurée à la clé / déformée / avec des pierres qui se détachent),
- Voûtains en brique pulvérulents ou fissurés,
- Poutrelles métalliques corrodées (feuilletage, perte de section),
- Enduit ciment décollé avec risque de chute de plaques,
- Murs d’appui de la voûte qui s’écartent.`,
    analyse: `La voûte pousse sur ses murs d’appui : si ceux-ci s’écartent, la voûte s’affaisse et se fissure à la clé.
La corrosion des poutrelles réduit leur résistance et fait éclater les voûtains.
Au vu de l’état de dégradation, la solidité du plancher ne peut pas être justifiée.` + VERIF,
    investigations: `Relevé de la géométrie de la voûte et suivi des fissures.
Mesure des pertes de section des poutrelles par un bureau d’études structure.`,
    precos: [
      { id: 'r26-voute-etai', titre: 'Étaiement immédiat', lots: ['Maçon – tailleur de pierre'], texte: `Au vu de l’état de dégradation avancé du plancher haut de cave, nous ne pouvons pas justifier sa solidité. En conséquence, nous préconisons l’étaiement de ce dernier sans délai.` },
      { id: 'r26-voute-rejointoiement', titre: 'Rejointoiement et calage des voûtes', lots: ['Maçon – tailleur de pierre'], texte: `Nous préconisons la consolidation de la voûte :
- Purge des joints dégradés et des enduits ciment,
- Calage des pierres et des claveaux qui ont bougé,
- Rejointoiement à la chaux,
- Injection de coulis de chaux dans les vides si nécessaire.` },
      { id: 'r26-voute-tirant', titre: 'Tirant de voûte', lots: ['Serrurier-métallier', 'Ingénieur structure (BET)'], texte: `Nous préconisons la pose d’un tirant métallique avec ancres, dimensionné par un bureau d’études, pour reprendre la poussée de la voûte et empêcher l’écartement des murs.` },
      { id: 'r26-voute-poutrelles', titre: 'Remplacement des poutrelles et voûtains', lots: ['Maçon – tailleur de pierre', 'Ingénieur structure (BET)'], texte: `Suite à la mise en sécurité provisoire, nous préconisons le remplacement des poutrelles et voûtains dégradés, dimensionné suite à la réalisation d’un diagnostic structurel et d’une étude de conception.` },
    ],
  },
  {
    type: 'Planchers déformés', famille: 'Fissures & structure', element: 'Plancher', priorite: 'P2', lots: ['Charpentier', 'Ingénieur structure (BET)'], unite: 'm²',
    alias: ['Déformation de plancher', 'Fente de poutre', 'Plancher technique dégradé'],
    constat: `Nous avons relevé une déformation du plancher :
- Flèche visible au milieu de la portée,
- Plancher souple, qui vibre à la marche,
- Fente (longitudinale / traversante) sur une poutre ou une solive,
- Têtes de solives humides ou dégradées dans le mur,
- Fissures du plafond en dessous.`,
    analyse: `Le plancher est sollicité au-delà de sa capacité (charges ajoutées, portée importante) ou ses bois ont perdu de leur résistance (humidité, insectes).
Une fente longitudinale est souvent un simple retrait du bois et n’affaiblit pas la poutre ; une fente traversante ou oblique est plus préoccupante.` + VERIF,
    investigations: `Sondage des têtes de poutres encastrées dans le mur.
Vérification de la section des bois et des charges par un bureau d’études.`,
    precos: [
      { id: 'r26-plancher-moisage', titre: 'Moisage ou renfort des solives', lots: ['Charpentier'], texte: `Nous préconisons le renforcement des solives par moisage (pièces de bois boulonnées de part et d’autre) ou par une pièce de renfort, dimensionné par un bureau d’études.` },
      { id: 'r26-plancher-remplacement', titre: 'Remplacement des solives atteintes', lots: ['Charpentier'], texte: `Nous préconisons le remplacement des solives ou poutres trop dégradées par des bois de même essence et de section adaptée, avec un traitement des appuis dans le mur (ventilation, protection contre l’humidité).` },
      { id: 'r26-plancher-etai', titre: 'Étaiement provisoire', lots: ['Charpentier'], texte: `Nous préconisons l’étaiement provisoire du plancher (étais sur bastaings haut et bas) en attendant les travaux de renforcement.` },
      { id: 'r26-plancher-charges', titre: 'Allègement des charges (stockage, cloisons)', lots: ['Agent de nettoyage'], texte: `Nous préconisons l’allègement des charges sur le plancher : déplacement des stockages lourds, vérification avant toute pose de chape, de baignoire ou de cloison maçonnée.` },
    ],
  },
  {
    type: 'Éléments métalliques corrodés', famille: 'Fissures & structure', element: 'Ferronnerie', priorite: 'P1', lots: ['Serrurier-métallier', 'Maçon – tailleur de pierre'], unite: 'forfait',
    alias: ['Corrosion d’aciers', 'Éléments métalliques oxydés en maçonnerie', 'Tirants corrodés ou non conformes', 'Garde-corps corrodé ou descellé', 'Éclatement de pierre au droit d’un scellement', 'Elements métalliques présentants des marques d\'oxydation/corrosion', 'Elements métalliques présentants des marques d’oxydation/corrosion'],
    constat: `Nous avons relevé la présence d’éléments métalliques (poutrelles / tirants / linteaux / gonds / garde-corps / scellements) présentant des traces d’oxydation et de corrosion :
- Feuilletage de l’acier et perte de section visible,
- Éclats de maçonnerie au droit des appuis et des scellements,
- Coulures de rouille sur la maçonnerie,
- Garde-corps descellé ou instable.`,
    analyse: `L’acier qui rouille gonfle : il fait éclater la pierre et les joints qui l’entourent et perd peu à peu sa résistance.
La corrosion est entretenue par l’humidité de la maçonnerie.
Lorsque l’élément est porteur (poutrelle, tirant), sa tenue ne peut plus être justifiée.` + VERIF,
    investigations: `Mesure des pertes de section et vérification de la capacité portante par un bureau d’études structure.
Vérification de la stabilité des garde-corps.`,
    precos: [
      { id: 'r26-metal-etai', titre: 'Étaiement sans délai si la tenue est en cause', lots: ['Maçon – tailleur de pierre'], texte: `Au vu de l’état de corrosion des éléments porteurs, nous ne pouvons pas justifier leur solidité. En conséquence, nous préconisons un étaiement sans délai, en attendant leur traitement ou leur remplacement.` },
      { id: 'r26-metal-passivation', titre: 'Dégagement, brossage et passivation', lots: ['Serrurier-métallier'], texte: `Nous préconisons le traitement des éléments métalliques à conserver :
- Dégagement des éléments dans la maçonnerie,
- Brossage et décapage de la rouille,
- Passivation et protection anticorrosion,
- Calfeutrement à la chaux et reprise des maçonneries éclatées.` },
      { id: 'r26-metal-inox', titre: 'Remplacement par de l’inox', lots: ['Serrurier-métallier'], texte: `Nous préconisons le remplacement des éléments trop corrodés (scellements, agrafes, gonds) par des éléments en acier inoxydable, qui ne gonflent pas et n’abîment plus la pierre.` },
      { id: 'r26-metal-scellements', titre: 'Dépose des scellements au ciment', lots: ['Maçon – tailleur de pierre'], texte: `Nous préconisons le traitement des éléments métalliques fixés en maçonneries :
- Purge des éléments obsolètes,
- Lors de la purge, prévoir le calfeutrement ou la mise en place de bouchons,
- Reprise des scellements au mortier de chaux ou au plomb.` },
      { id: 'r26-metal-suivi', titre: 'Protection anticorrosion et suivi', lots: ['Serrurier-métallier'], texte: `Nous préconisons une protection anticorrosion des éléments traités (peinture adaptée) et un contrôle régulier de leur état, en particulier après une période humide.` },
    ],
  },
  {
    type: 'Maçonnerie désorganisée ou écrasée', famille: 'Fissures & structure', element: 'Mur', priorite: 'P2', lots: ['Maçon – tailleur de pierre'], unite: 'm²',
    alias: ['Écrasement de maçonnerie', 'Maçonnerie désorganisée', 'Défaut d’appareillage ou de harpage'],
    constat: `Nous avons relevé une maçonnerie désorganisée :
- Pierres déplacées, mal calées ou manquantes,
- Pierres écrasées ou fendues sous une charge (appui de poutre, trumeau),
- Appareillage défait, joints vides,
- Harpage insuffisant à la jonction (de deux murs / entre moellons et pierre de taille).`,
    analyse: `La maçonnerie a perdu sa cohésion : les pierres ne sont plus liées entre elles et travaillent séparément.
L’écrasement signale une charge concentrée trop importante pour la pierre ou pour le mortier.` + VERIF,
    investigations: `Sondages pour vérifier la conception des maçonneries.
Vérification des charges reprises par la zone écrasée.`,
    precos: [
      { id: 'r26-desorg-remaillage', titre: 'Remaillage par petites parties', lots: ['Maçon – tailleur de pierre'], texte: `Nous préconisons le remaillage de la maçonnerie par petites parties :
- Dépose des pierres désorganisées par passes successives,
- Remontage à la chaux en assurant le harpage avec les parties saines,
- Blocage / recalage / goujonnage des pierres si besoin.` },
      { id: 'r26-desorg-reprise', titre: 'Reprise ponctuelle à la chaux', lots: ['Maçon – tailleur de pierre'], texte: `Nous préconisons la reprise ponctuelle de la maçonnerie : recalage des pierres, comblement des vides et rejointoiement au mortier de chaux.` },
      { id: 'r26-desorg-repartiteur', titre: 'Répartiteur de charge sous appui', lots: ['Maçon – tailleur de pierre', 'Ingénieur structure (BET)'], texte: `Nous préconisons la mise en place d’un répartiteur de charge (pierre dure ou sommier) sous l’appui, pour étaler la charge sur une plus grande surface de maçonnerie.` },
    ],
  },
];

/* ═════════════════════════════ Pierre, joints et enduits ═════════════════════════════ */
const PIERRE: Def[] = [
  {
    type: 'Altération de la pierre', famille: 'Pierre & enduits', element: 'Pierre', priorite: 'P3', lots: ['Maçon – tailleur de pierre'], unite: 'm²',
    alias: ['Desquamation', 'Exfoliation', 'Alvéolisation', 'Pulvérulence de la pierre', 'Écaillage ou boursouflure de surface', 'Gélifraction', 'Érosion du parement', 'Épaufrure ou éclat d’arête', 'Fissure dans un bloc de pierre', 'Élévation en pierre dégradée', 'Escalier en pierre dégradé'],
    constat: `Nous avons relevé une altération de la pierre :
- Desquamation (plaques qui se détachent en surface),
- Pulvérulence (la pierre s’effrite au toucher),
- Alvéolisation (petites cavités creusées dans la pierre),
- Écaillage ou éclats d’arêtes,
- Pierres fendues par le gel,
- Perte de matière importante sur certaines pierres.`,
    analyse: `L’eau et les sels qu’elle transporte, le gel et les réparations au ciment dégradent progressivement la surface de la pierre.
La pierre se dégrade là où l’eau s’évapore : le plus souvent autour de joints ou d’enduits trop durs, qui concentrent l’humidité dans la pierre.` + VERIF,
    investigations: `Vérification de l’état des pierres par sonnage.
Identification de la pierre (nature, carrière) pour les remplacements.`,
    precos: [
      { id: 'r26-pierre-surveillance', titre: 'Surveillance', lots: ['Maçon – tailleur de pierre'], texte: `Nous préconisons une surveillance de l’évolution de l’altération (photographies datées des mêmes zones, une fois par an), après traitement des causes d’humidité.` },
      { id: 'r26-pierre-ragreage', titre: 'Ragréage au mortier de chaux de restauration', lots: ['Maçon – tailleur de pierre'], texte: `Nous préconisons la reprise des pierres peu altérées :
- Purge des parties friables,
- Ragréage au mortier de chaux de restauration, de teinte et de dureté adaptées à la pierre.` },
      { id: 'r26-pierre-remplacement', titre: 'Remplacement des pierres trop altérées', lots: ['Maçon – tailleur de pierre'], texte: `Nous préconisons le remplacement des pierres trop altérées par des pierres de même nature et de même dureté, posées au mortier de chaux, après purge des pierres dégradées.` },
      { id: 'r26-pierre-greffe', titre: 'Greffe ou incrustation de pierre', lots: ['Maçon – tailleur de pierre'], texte: `Nous préconisons, pour les pierres localement atteintes, la greffe (incrustation) d’une pièce de pierre neuve de même nature, collée et goujonnée, qui conserve le reste de la pierre d’origine.` },
      { id: 'r26-pierre-badigeon', titre: 'Badigeon protecteur à la chaux', lots: ['Façadier'], texte: `Nous préconisons l’application d’un badigeon de chaux, qui protège la surface de la pierre tout en la laissant respirer, à renouveler tous les dix à quinze ans.` },
    ],
  },
  {
    type: 'Joints au ciment et reprises inadaptées', famille: 'Pierre & enduits', element: 'Joint', priorite: 'P2', lots: ['Maçon – tailleur de pierre', 'Façadier'], unite: 'm²', prixId: 'rejointoiement',
    alias: ['Joints ciment bloquants', 'Joints dégarnis ou creusés', 'Ragréage ou reprise inadaptée', 'Traces d’anciennes réparations altérées aujourd’hui', 'Traces d\'anciennes réparations altérées aujourd\'hui', 'Enduit ciment sur mur en terre'],
    constat: `Nous avons relevé des joints et des reprises inadaptés :
- Joints au ciment, plus durs que la pierre,
- Pierres en retrait ou dégradées autour des joints,
- Joints dégarnis, creusés ou vides,
- Anciennes réparations au ciment, altérées aujourd’hui,
- Ragréages au ciment qui se décollent de la pierre.`,
    analyse: `Le ciment, plus dur et imperméable que la pierre, bloque l’évaporation : l’humidité se concentre dans la pierre, qui s’altère, et sa rigidité crée des tensions qui fendent les pierres voisines.
Les joints dégarnis laissent entrer l’eau dans le mur.
Dans ce cas, l’enduit ou le joint ciment protège encore les pierres de l’eau ; il n’exclut pas que les pierres présentes en dessous soient altérées.` + VERIF,
    investigations: `Analyse de mortier si la nature du joint est incertaine.
Vérification de l’état des pierres présentes sous les enduits.
Analyse du besoin de conservation des éléments en ciment pour la pérennité des matériaux.`,
    precos: [
      { id: 'r26-joints-degarnissage', titre: 'Dégarnissage soigné des joints', lots: ['Maçon – tailleur de pierre'], texte: `Nous préconisons le dégarnissage soigné des joints au ciment, sur une profondeur de 2 à 3 cm, sans épaufrer les pierres (outils manuels ou burin léger).` },
      { id: 'r26-joints-chaux', titre: 'Rejointoiement à la chaux', lots: ['Maçon – tailleur de pierre'], texte: `Nous préconisons le rejointoiement au mortier de chaux (CL 90 ou NHL 2 selon la pierre) et sable de rivière lavé, après un temps de séchage du mur.
Le nouveau mortier doit rester plus tendre et plus perméable que la pierre.` },
      { id: 'r26-joints-purge', titre: 'Purge des reprises au ciment', lots: ['Maçon – tailleur de pierre'], texte: `Nous préconisons la purge des reprises et ragréages au ciment adjacents aux zones altérées, puis :
- Vérification de l’état des pierres,
- Réfection des pierres dégradées ou remplacement si besoin,
- Rejointoiement à la chaux afin de laisser l’humidité s’évacuer par les joints.` },
      { id: 'r26-joints-pierre-vue', titre: 'Rejointoiement à pierre vue', lots: ['Maçon – tailleur de pierre'], texte: `Nous proposons un rejointoiement « à pierre vue » : le mortier de chaux affleure la pierre sans la recouvrir, ce qui laisse les pierres apparentes tout en protégeant le cœur du mur.` },
    ],
  },
  {
    type: 'Enduit dégradé', famille: 'Pierre & enduits', element: 'Enduit', priorite: 'P2', lots: ['Façadier'], unite: 'm²', prixId: 'enduit-chaux',
    alias: ['Décollement d’enduit', 'Enduit fissuré', 'Faïençage de l’enduit', 'Enduit plâtre extérieur dégradé', 'Enduit ciment dégradé avec risque de chute', 'Fissure sur enduit', 'Décollement d’enduit et fissures'],
    constat: `Nous avons relevé un enduit (ciment / chaux / plâtre) en mauvais état :
- Enduit soufflé, sonnant creux,
- Zones de décollement, avec un risque de chute de plaques d’enduit,
- Fissures dans l’enduit,
- Faïençage (fines fissures en réseau),
- Enduit manquant par endroits, pierres à nu.`,
    analyse: `L’enduit ne colle plus à son support : l’humidité piégée derrière lui, le gel et la différence de dureté entre l’enduit et la maçonnerie le font décoller.
Une fissure limitée à l’enduit n’est pas forcément structurelle : elle traduit souvent un retrait de l’enduit ou un mouvement du support.
L’enduit ciment, proscrit sur la pierre, empêche le mur de sécher et masque l’état réel de la maçonnerie.` + VERIF,
    investigations: `Sondage au marteau pour délimiter les zones creuses.
Vérification de l’état des pierres présentes sous les enduits.`,
    precos: [
      { id: 'r26-enduit-purge', titre: 'Purge des parties décollées', lots: ['Façadier'], texte: `Nous préconisons la purge des enduits existants altérés (totale si l’enduit est au ciment), puis :
- Vérification de l’état des pierres et des joints,
- Réfection des pierres dégradées et des joints à la chaux,
- Temps de séchage du support.` },
      { id: 'r26-enduit-trois-couches', titre: 'Enduit chaux en trois couches', lots: ['Façadier'], texte: `Nous préconisons la réalisation d’un enduit à la chaux naturelle en trois couches (gobetis, corps d’enduit, finition), perméable à la vapeur d’eau et compatible avec le support.` },
      { id: 'r26-enduit-chanvre', titre: 'Enduit chaux-chanvre correcteur thermique', lots: ['Façadier', 'Plâtrier-plaquiste'], texte: `Nous proposons un enduit chaux-chanvre (3 à 6 cm) : il régule l’humidité, supprime l’effet de paroi froide et améliore le confort sans bloquer la vapeur d’eau.` },
      { id: 'r26-enduit-terre', titre: 'Enduit terre à l’intérieur', lots: ['Plâtrier-plaquiste'], texte: `Nous proposons, à l’intérieur, un enduit à la terre : très perméable à la vapeur d’eau, il régule l’humidité de l’air et convient bien aux murs anciens en pierre ou en terre.` },
      { id: 'r26-enduit-securite', titre: 'Mise en sécurité (filet ou purge immédiate)', lots: ['Façadier'], texte: `Sans délai, nous préconisons la mise en sécurité des zones d’enduit qui menacent de tomber : purge immédiate des plaques décollées, ou filet de protection et périmètre de sécurité en attendant les travaux.` },
    ],
  },
  {
    type: 'Revêtements étanches', famille: 'Pierre & enduits', element: 'Mur', priorite: 'P2', lots: ['Façadier', 'Peintre'], unite: 'm²',
    alias: ['Peinture ou revêtement filmogène sur maçonnerie'],
    constat: `Nous avons relevé un revêtement étanche sur la maçonnerie (peinture filmogène / pliolite / revêtement plastique / hydrofuge) :
- Revêtement qui cloque et s’écaille,
- Humidité et salissures piégées sous le revêtement,
- Pierre dégradée sous les zones décollées.`,
    analyse: `Le revêtement forme un film qui empêche la vapeur d’eau de sortir : l’humidité s’accumule derrière lui, le fait cloquer et dégrade la pierre en dessous.` + VERIF,
    investigations: `Test du revêtement (goutte d’eau, essai de décapage) pour identifier sa nature.
Recherche de plomb dans les peintures anciennes avant décapage.`,
    precos: [
      { id: 'r26-revet-decapage', titre: 'Décapage doux', lots: ['Peintre'], texte: `Nous préconisons le décapage doux du revêtement (décapant gel adapté, rinçage basse pression ou hydrogommage), sans sablage ni haute pression qui abîment la pierre.` },
      { id: 'r26-revet-silicate', titre: 'Peinture minérale au silicate', lots: ['Peintre'], texte: `Nous préconisons, après décapage, une peinture minérale au silicate : elle se lie au support et reste perméable à la vapeur d’eau.` },
      { id: 'r26-revet-badigeon', titre: 'Badigeon de chaux', lots: ['Façadier'], texte: `Nous préconisons, après décapage, un badigeon de chaux (éventuellement teinté) qui protège la maçonnerie sans la fermer.` },
    ],
  },
  {
    type: 'Salissures et colonisation', famille: 'Pierre & enduits', element: 'Pierre', priorite: 'P3', lots: ['Agent de nettoyage', 'Maçon – tailleur de pierre'], unite: 'm²',
    alias: ['Encrassement / croûte noire', 'Colonisation biologique (mousses, algues, lichens)', 'Végétation dans la maçonnerie', 'Graffitis / tags', 'Coulures et salissures de ruissellement'],
    constat: `Nous avons relevé des salissures et une colonisation de la façade :
- Croûtes noires sur les parties abritées de la pluie,
- Coulures et salissures de ruissellement,
- Mousses, algues et lichens,
- Végétation (lierre, arbustes) enracinée dans les joints,
- Fientes de pigeons,
- Graffitis.`,
    analyse: `Les salissures retiennent l’humidité en surface ; les croûtes noires durcissent et finissent par arracher la surface de la pierre.
Les racines des végétaux élargissent les joints et déstabilisent les pierres.`,
    investigations: `Essai de nettoyage sur une petite surface avant de choisir la méthode.`,
    precos: [
      { id: 'r26-sal-nebulisation', titre: 'Nettoyage doux par nébulisation', lots: ['Agent de nettoyage'], texte: `Nous préconisons un nettoyage doux par nébulisation (brouillard d’eau à très basse pression) pour ramollir les croûtes noires, complété par un brossage manuel.` },
      { id: 'r26-sal-gommage', titre: 'Gommage basse pression', lots: ['Agent de nettoyage'], texte: `Nous préconisons un gommage à basse pression (hydrogommage avec un abrasif fin), après essai sur une petite surface, sans sablage ni haute pression.` },
      { id: 'r26-sal-vegetaux', titre: 'Dévégétalisation et rejointoiement', lots: ['Maçon – tailleur de pierre'], texte: `Nous préconisons le traitement des végétaux, mousses et lichens :
- Retrait des végétaux et de leurs racines,
- Réalisation d’un traitement anti-mousses,
- Nettoyage des façades (manuel / hydrogommage),
- Rejointoiement à la chaux des joints ouverts par les racines.` },
      { id: 'r26-sal-pigeons', titre: 'Dispositif anti-pigeons', lots: ['Couvreur-zingueur'], texte: `Nous préconisons la pose de dispositifs anti-pigeons (filets, pics ou fils tendus) sur les corniches, appuis et rebords où ils se posent, après nettoyage et désinfection.` },
      { id: 'r26-sal-graffiti', titre: 'Protection anti-graffiti sacrificielle', lots: ['Peintre'], texte: `Nous proposons, après nettoyage des graffitis, une protection anti-graffiti sacrificielle (perméable à la vapeur d’eau), qui s’enlève avec les tags lors du nettoyage suivant.` },
    ],
  },
  {
    type: 'Éléments saillants dégradés', famille: 'Pierre & enduits', element: 'Corniche / bandeau', priorite: 'P2', lots: ['Maçon – tailleur de pierre', 'Couvreur-zingueur'], unite: 'mètre linéaire',
    alias: ['Bandeaux et corniches dégradés', 'Corniche ou bandeau dégradé', 'Tête de mur ou chaperon dégradé'],
    constat: `Nous avons relevé un état dégradé des éléments en saillie (corniches / bandeaux / chaperons / têtes de murs) :
- Pierres dégradées, fendues ou instables,
- Taches noires, mousses et lichens,
- Absence de protection sur le dessus,
- Joints ouverts sur la face supérieure.`,
    analyse: `Les pierres en saillie reçoivent directement la pluie : sans protection, elles se dégradent et peuvent devenir instables, avec un risque de chute.` + VERIF,
    investigations: `Vérification de la stabilité des pierres et de leur état par sonnage.`,
    precos: [
      { id: 'r26-saillie-purge', titre: 'Purge des éléments instables', lots: ['Maçon – tailleur de pierre'], texte: `Sans délai, nous préconisons la purge des éléments instables, avec un périmètre de sécurité en pied de façade le temps des travaux.` },
      { id: 'r26-saillie-reprise', titre: 'Ragréage ou remplacement de pierre', lots: ['Maçon – tailleur de pierre'], texte: `Traitement des bandeaux et corniches :
- Vérification de la stabilité des pierres ;
- Vérification de l’état des pierres par sonnage ;
- Réfection ou remplacement des pierres si besoin ;
- Recalage et blocage des pierres ;
- Rejointoiement à la chaux.` },
      { id: 'r26-saillie-couvertine', titre: 'Couvertine en zinc ou en plomb', lots: ['Couvreur-zingueur'], texte: `Nous préconisons la pose de couvertines en zinc ou en plomb sur le dessus des éléments en saillie, avec une pente et une goutte d’eau, pour les protéger de la pluie.` },
    ],
  },
  {
    type: 'Soubassement dégradé', famille: 'Pierre & enduits', element: 'Soubassement', priorite: 'P2', lots: ['Maçon – tailleur de pierre'], unite: 'mètre linéaire',
    alias: ['Soubassement dégradé (manque de matière)', 'Érosion du pied de mur en terre'],
    constat: `Nous avons relevé un soubassement dégradé :
- Manque de matière en pied de mur,
- Pierres ou terre érodées par le rejaillissement de la pluie,
- Enduit de soubassement décollé,
- Pied de mur humide.`,
    analyse: `Le pied de mur reçoit les rejaillissements de pluie et l’humidité du sol : il s’érode plus vite que le reste de la façade.
Pour un mur en terre, la perte de matière en pied de mur réduit sa section porteuse.` + VERIF,
    investigations: `Mesure de la profondeur de l’érosion et vérification de la stabilité du mur au-dessus.`,
    precos: [
      { id: 'r26-soub-rechaussement', titre: 'Rechaussement du pied de mur', lots: ['Maçon – tailleur de pierre'], texte: `Nous préconisons le rechaussement du pied de mur : reconstitution de la matière manquante (pierre, brique ou terre selon le mur d’origine) au mortier de chaux, par petites parties.` },
      { id: 'r26-soub-sacrificiel', titre: 'Enduit de soubassement sacrificiel', lots: ['Façadier'], texte: `Nous préconisons un enduit de soubassement sacrificiel à la chaux, sur 50 cm à 1 m de hauteur : il protège le pied de mur et se remplace lorsqu’il est usé.` },
      { id: 'r26-soub-eaux', titre: 'Gestion des eaux en pied de mur', lots: ['Terrassier'], texte: `Nous préconisons la gestion des eaux en pied de mur : bande de gravier pour limiter les rejaillissements, reprise des pentes, raccordement des descentes d’eaux pluviales.` },
    ],
  },
];

/* ═════════════════════════════ Bois ═════════════════════════════ */
const BOIS: Def[] = [
  {
    type: 'Bois attaqués', famille: 'Bois', element: 'Charpente', priorite: 'P2', lots: ['Diagnostiqueur', 'Charpentier'], unite: 'forfait',
    alias: ['Champignon lignivore', 'Attaque xylophage', 'Termites', 'Éléments bois dégradés (xylophages, pourriture)'],
    constat: `Nous avons relevé des bois dégradés :
- Trous d’envol et vermoulure (sciure fine) en surface,
- Bois qui s’enfonce sous la pointe d’un outil,
- Pourriture cubique (bois brun qui se casse en petits cubes),
- Filaments ou tache cotonneuse blanche (champignon),
- Cordonnets ou galeries en terre (termites).`,
    analyse: `Les insectes à larves et les champignons se développent dans les bois humides et mal ventilés ; ils réduisent la section résistante du bois.
La mérule (champignon lignivore) se propage rapidement, y compris à travers les maçonneries : sa présence demande une intervention rapide.
L’attaque peut être ancienne et éteinte : seul un diagnostic permet de le savoir.` + VERIF,
    investigations: `Diagnostic parasitaire des bois par un diagnostiqueur agréé (insectes, champignons, termites).
Sondage des bois pour mesurer la section saine restante.`,
    precos: [
      { id: 'r26-bois-diag', titre: 'Diagnostic parasitaire', lots: ['Diagnostiqueur'], texte: `L’ensemble des éléments bois devra faire l’objet d’un état sanitaire (diagnostic xylophages et fongiques) exhaustif par un diagnostiqueur agréé.` },
      { id: 'r26-bois-curatif', titre: 'Traitement curatif', lots: ['Charpentier'], texte: `Nous préconisons un traitement curatif des bois atteints (bûchage des parties vermoulues, injection et pulvérisation d’un produit adapté), par une entreprise certifiée.` },
      { id: 'r26-bois-remplacement', titre: 'Purge et remplacement des bois atteints', lots: ['Charpentier'], texte: `Après réalisation du diagnostic, nous préconisons la réfection (ou le remplacement) des éléments bois en mauvais état, par des bois de même essence et de section adaptée.` },
      { id: 'r26-bois-merule', titre: 'Assèchement et suivi de la mérule', lots: ['Charpentier', 'Diagnostiqueur'], texte: `En présence de mérule, nous préconisons :
- Suppression de la source d’humidité et ventilation,
- Purge des bois atteints et des matériaux contaminés au-delà de la zone visible,
- Traitement des maçonneries traversées,
- Suivi pendant plusieurs mois pour vérifier l’arrêt de la propagation.
La présence de mérule doit être déclarée en mairie.` },
    ],
  },
  {
    type: 'Charpente déformée ou désassemblée', famille: 'Bois', element: 'Charpente', priorite: 'P2', lots: ['Charpentier'], unite: 'forfait',
    alias: ['Déformation de la charpente', 'Assemblage de charpente déboîté ou rompu'],
    constat: `Nous avons relevé une charpente déformée :
- Faîtage ou pannes qui fléchissent,
- Chevrons déformés, couverture ondulée,
- Assemblage (déboîté / fendu / rompu),
- Chevilles manquantes ou cassées.`,
    analyse: `La charpente s’est déformée sous les charges ou par l’affaiblissement de certaines pièces : les assemblages ne tiennent plus les pièces entre elles.
Une charpente qui pousse sur les murs peut provoquer leur déversement.` + VERIF,
    investigations: `Relevé de la charpente et des déformations.
Vérification de l’état des assemblages et des appuis sur les murs.`,
    precos: [
      { id: 'r26-charp-assemblages', titre: 'Révision des assemblages', lots: ['Charpentier'], texte: `Nous préconisons la révision des assemblages : recalage des pièces, remplacement des chevilles, pose de ferrures (étriers, équerres) là où l’assemblage est trop affaibli.` },
      { id: 'r26-charp-moisage', titre: 'Moisage ou renfort', lots: ['Charpentier'], texte: `Nous préconisons le renforcement des pièces déformées par moisage (pièces de bois boulonnées de part et d’autre) ou par un renfort dimensionné par un bureau d’études.` },
      { id: 'r26-charp-chene', titre: 'Remplacement à l’identique en chêne', lots: ['Charpentier'], texte: `Nous préconisons le remplacement des pièces trop dégradées à l’identique, en chêne (ou en essence d’origine), avec des assemblages traditionnels chevillés.` },
    ],
  },
  {
    type: 'Pan de bois et torchis', famille: 'Bois', element: 'Pan de bois', priorite: 'P2', lots: ['Charpentier', 'Façadier'], unite: 'm²',
    alias: ['Dégradation du pan de bois', 'Torchis dégradé ou manquant'],
    constat: `Nous avons relevé un pan de bois dégradé :
- Pièces de bois pourries, surtout en partie basse,
- Remplissage (torchis / brique / plâtre) fissuré ou manquant,
- Remplissage refait au ciment,
- Déformation du pan de bois.`,
    analyse: `L’eau qui stagne dans les assemblages et derrière les remplissages étanches fait pourrir les bois ; le pan de bois se déforme et les remplissages se fissurent.` + VERIF,
    investigations: `Sondage des pièces de bois, notamment des sablières et des assemblages bas.`,
    precos: [
      { id: 'r26-pan-pieces', titre: 'Remplacement des pièces', lots: ['Charpentier'], texte: `Nous préconisons le remplacement des pièces de bois pourries par des pièces de même essence, assemblées à l’identique (tenons, mortaises, chevilles).` },
      { id: 'r26-pan-torchis', titre: 'Torchis neuf', lots: ['Façadier'], texte: `Nous préconisons la réfection des remplissages en torchis (terre, paille et chaux), après dépose des remplissages au ciment.` },
      { id: 'r26-pan-chanvre', titre: 'Remplissage chaux-chanvre', lots: ['Façadier'], texte: `Nous proposons un remplissage en chaux-chanvre, qui reste perméable à la vapeur d’eau et améliore l’isolation du pan de bois.` },
    ],
  },
  {
    type: 'Pieds de poteaux et sablières', famille: 'Bois', element: 'Charpente', priorite: 'P2', lots: ['Charpentier'], unite: 'unité',
    alias: ['Pourriture des pieds de poteaux et sablière basse'],
    constat: `Nous avons relevé une pourriture des bois en partie basse :
- Pied de poteau pourri au contact du sol,
- Sablière basse dégradée,
- Bois enterré ou noyé dans un sol béton.`,
    analyse: `Au contact du sol, le bois absorbe l’humidité et pourrit : la partie basse perd sa résistance et l’ensemble s’affaisse.` + VERIF,
    investigations: `Sondage des bois pour délimiter la partie saine.`,
    precos: [
      { id: 'r26-pied-prothese', titre: 'Prothèse bois', lots: ['Charpentier'], texte: `Nous préconisons la pose d’une prothèse bois : coupe de la partie pourrie et greffe d’une pièce neuve de même essence, assemblée à la partie saine (trait de Jupiter, boulons).` },
      { id: 'r26-pied-relevage', titre: 'Relevage et isolation du sol', lots: ['Charpentier', 'Maçon – tailleur de pierre'], texte: `Nous préconisons le relevage du bois au-dessus du sol (étaiement provisoire), avec une coupure de capillarité entre le bois et son appui.` },
      { id: 'r26-pied-socle', titre: 'Socle en pierre sous poteau', lots: ['Maçon – tailleur de pierre'], texte: `Nous préconisons la mise en place d’un socle en pierre (dé) sous le poteau, qui l’éloigne du sol et de l’humidité.` },
    ],
  },
];

/* ═════════════════════════════ Confort et équipements ═════════════════════════════ */
const CONFORT: Def[] = [
  {
    type: 'Isolation absente ou inadaptée', famille: 'Autres', element: 'Mur', priorite: 'P3', lots: ['Plâtrier-plaquiste', 'Couvreur-zingueur'], unite: 'm²',
    alias: ['Absence ou insuffisance d’isolation'],
    constat: `Nous avons relevé une isolation (absente / insuffisante / inadaptée) :
- Combles non isolés ou isolation tassée,
- Murs sans isolation, parois froides,
- Isolant étanche (polystyrène, mousse projetée) contre un mur ancien.`,
    analyse: `Sans isolation, les pertes de chaleur sont importantes et les parois froides favorisent la condensation.
Un isolant étanche contre un mur ancien empêche la vapeur d’eau de sortir : le mur reste humide et se dégrade derrière l’isolant.`,
    investigations: `Sondage de l’isolation existante (nature, épaisseur, état).`,
    precos: [
      { id: 'r26-iso-combles', titre: 'Isolation des combles', lots: ['Couvreur-zingueur', 'Plâtrier-plaquiste'], texte: `Nous préconisons en priorité l’isolation des combles (laine de bois, ouate de cellulose ou laine de chanvre), qui offre le meilleur gain pour un coût limité.` },
      { id: 'r26-iso-chanvre', titre: 'Isolation chaux-chanvre', lots: ['Façadier', 'Plâtrier-plaquiste'], texte: `Nous proposons une isolation des murs en chaux-chanvre (projeté ou banché) : elle isole, régule l’humidité et reste perméable à la vapeur d’eau.` },
      { id: 'r26-iso-fibre', titre: 'Panneaux de fibre de bois', lots: ['Plâtrier-plaquiste'], texte: `Nous proposons une isolation par panneaux de fibre de bois, enduits à la chaux ou habillés, posés contre le mur ancien sans film étanche.` },
      { id: 'r26-iso-liege', titre: 'Liège expansé', lots: ['Plâtrier-plaquiste'], texte: `Nous proposons une isolation en panneaux de liège expansé, imputrescibles et perméables à la vapeur d’eau, adaptés aux pièces humides et aux murs anciens.` },
      { id: 'r26-iso-depose', titre: 'Dépose des isolants étanches', lots: ['Plâtrier-plaquiste'], texte: `Nous préconisons la dépose des isolants étanches (polystyrène, mousse polyuréthane) contre les murs anciens, le séchage des murs, puis une isolation perméable à la vapeur d’eau.` },
    ],
  },
  {
    type: 'Menuiseries vétustes', famille: 'Autres', element: 'Menuiserie', priorite: 'P3', lots: ['Menuisier'], unite: 'unité',
    alias: ['Menuiseries vétustes ou non étanches', 'Pourriture des menuiseries bois'],
    constat: `Nous avons relevé des menuiseries vétustes :
- Bois dégradé ou pourri en partie basse,
- Simple vitrage,
- Jeu important, menuiseries qui ferment mal,
- Absence de joints d’étanchéité,
- Calfeutrements défaillants entre la menuiserie et la maçonnerie.`,
    analyse: `Les menuiseries ne sont plus étanches à l’air et à l’eau : pertes de chaleur, infiltrations par les tableaux et dégradation des appuis.`,
    investigations: `Vérification de l’état des bois et des pièces d’appui.`,
    precos: [
      { id: 'r26-menui-restauration', titre: 'Restauration des menuiseries', lots: ['Menuisier'], texte: `Nous préconisons la restauration des menuiseries :
- Remplacement des parties de bois pourries,
- Réglage des ouvrants et pose de joints,
- Réfection de l’étanchéité par la réalisation de calfeutrements,
- Peinture microporeuse ou huile adaptée.` },
      { id: 'r26-menui-survitrage', titre: 'Survitrage ou double fenêtre', lots: ['Menuisier'], texte: `Nous proposons un survitrage ou une double fenêtre intérieure, qui améliore le confort tout en conservant les menuiseries anciennes.` },
      { id: 'r26-menui-remplacement', titre: 'Remplacement à l’identique', lots: ['Menuisier'], texte: `Nous préconisons le remplacement des menuiseries trop dégradées à l’identique (bois, dessin et sections d’origine), avec un vitrage isolant adapté.` },
    ],
  },
  {
    type: 'Cheminées et conduits', famille: 'Autres', element: 'Conduit', priorite: 'P2', lots: ['Fumiste', 'Couvreur-zingueur', 'Maçon – tailleur de pierre'], unite: 'unité',
    alias: ['Taches de suie ou de bistre', 'Conduit de fumée non conforme', 'Souche de cheminée dégradée', 'Conduit en pierre dégradé'],
    constat: `Nous avons relevé un désordre sur (la cheminée / le conduit / la souche) :
- Taches de suie ou de bistre sur les murs traversés par le conduit,
- Conduit non tubé ou non conforme,
- Souche de cheminée fissurée, joints ouverts, pierres instables,
- Absence de chapeau de souche.`,
    analyse: `Le bistre (dépôt goudronneux) traverse les maçonneries et les tache ; un conduit fissuré présente un risque d’incendie et d’intoxication.
La souche exposée aux intempéries se dégrade et peut laisser entrer l’eau.` + VERIF,
    investigations: `Ramonage et inspection du conduit par caméra.
Vérification de la stabilité de la souche.`,
    precos: [
      { id: 'r26-chem-ramonage', titre: 'Ramonage et inspection', lots: ['Fumiste'], texte: `Nous préconisons le ramonage du conduit et son inspection par caméra, avec un certificat de ramonage, avant toute utilisation.` },
      { id: 'r26-chem-tubage', titre: 'Tubage ou chemisage', lots: ['Fumiste'], texte: `Nous préconisons le tubage (gaine inox) ou le chemisage du conduit, adapté à l’appareil de chauffage, pour rendre le conduit étanche et conforme.` },
      { id: 'r26-chem-chapeau', titre: 'Chapeau de souche', lots: ['Couvreur-zingueur'], texte: `Nous préconisons la réfection de la souche (rejointoiement à la chaux, remplacement des pierres ou briques dégradées) et la pose d’un chapeau de souche, qui protège le conduit de la pluie.` },
    ],
  },
  {
    type: 'Réseaux et installations', famille: 'Autres', element: 'Réseaux', priorite: 'P2', lots: ['Électricien', 'Plombier', 'Maçon – tailleur de pierre'], unite: 'forfait',
    alias: ['Installation électrique vétuste', 'Réseaux et éléments traversant les élévations'],
    constat: `Nous avons relevé des réseaux en mauvais état :
- Installation électrique vétuste (fils apparents, tableau ancien, absence de terre),
- Réseaux et conduits traversant les élévations dans des réservations non conformes,
- Canalisations présentant des traces d’oxydation et de corrosion,
- Fuites ou traces d’humidité autour des réseaux.`,
    analyse: `Les réservations successives et l’oxydation des éléments métalliques fragilisent la maçonnerie et apportent de l’humidité (fuites, condensation).
Une installation électrique vétuste présente un risque d’incendie et d’électrocution.` + VERIF,
    investigations: `Diagnostic électrique par un professionnel certifié.
Vérification de l’état et de l’utilité des différents réseaux par passage caméra.`,
    precos: [
      { id: 'r26-res-diag', titre: 'Diagnostic électrique', lots: ['Électricien'], texte: `Nous préconisons un diagnostic de l’installation électrique par un professionnel certifié, avant tous travaux d’aménagement.` },
      { id: 'r26-res-securite', titre: 'Mise en sécurité', lots: ['Électricien'], texte: `Nous préconisons la mise en sécurité de l’installation électrique (protection différentielle, mise à la terre, suppression des fils apparents et des connexions dangereuses).` },
      { id: 'r26-res-traversees', titre: 'Rebouchage des traversées à la chaux', lots: ['Maçon – tailleur de pierre', 'Plombier'], texte: `Nous préconisons le dévoiement des réseaux et conduits traversant les élévations :
- Purge complète des réseaux inutiles et obsolètes,
- Brossage, passivation et protection (ou remplacement) des réseaux métalliques conservés,
- Rebouchage des traversées et réfection des maçonneries à la chaux.` },
    ],
  },
  {
    type: 'Observation impossible et encombrement', famille: 'Autres', element: 'Mur', priorite: 'P3', lots: ['Agent de nettoyage', 'Ingénieur structure (BET)'], unite: 'forfait',
    alias: ['Encombrement (stockages, déchets)', 'Éléments structurels dissimulés', 'Observations impossible (vue obstruée)'],
    constat: `Observation impossible : (la vue est obstruée par des stockages / la zone est masquée par un doublage ou un faux plafond / l’éclairage est limité).
- Stockages et déchets contre les murs,
- Éléments structurels dissimulés (doublage, coffrage, faux plafond),
- Zone non accessible le jour de la visite.`,
    analyse: `Aucun désordre n’a pu être observé dans cette zone : cela ne signifie pas qu’il n’y en a pas.
Les stockages contre les murs empêchent la ventilation et entretiennent l’humidité.`,
    investigations: `Visite complémentaire après désencombrement.
Sondages ciblés pour observer les éléments dissimulés.`,
    precos: [
      { id: 'r26-obs-desencombrement', titre: 'Désencombrement avant travaux', lots: ['Agent de nettoyage'], texte: `Nous préconisons le désencombrement de la zone (évacuation des stockages et déchets) afin de permettre l’observation des maçonneries et la ventilation des parois.` },
      { id: 'r26-obs-visite', titre: 'Visite complémentaire', lots: ['Ingénieur structure (BET)'], texte: `Nous préconisons une visite complémentaire après désencombrement, afin de compléter le diagnostic de cette zone.` },
      { id: 'r26-obs-sondages', titre: 'Sondages ciblés', lots: ['Ingénieur structure (BET)'], texte: `Nous préconisons la réalisation de sondages ciblés (dépose ponctuelle du doublage, du faux plafond ou de l’enduit) pour vérifier l’état des éléments dissimulés.` },
    ],
  },
  {
    type: 'Nuisibles et volatiles', famille: 'Autres', element: 'Couverture', priorite: 'P3', lots: ['Agent de nettoyage', 'Couvreur-zingueur'], unite: 'forfait',
    alias: ['Présence de volatiles', 'Fientes et salissures d’oiseaux'],
    constat: `Nous avons relevé la présence de (pigeons / rongeurs / nids) :
- Fientes accumulées sur les planchers, corniches et appuis,
- Nids dans les combles ou les cavités,
- Accès ouverts (trous, tuiles manquantes, soupiraux sans grille).`,
    analyse: `Les fientes sont acides : elles dégradent la pierre et les bois et présentent un risque sanitaire. Les nids bouchent les évacuations et retiennent l’humidité.`,
    investigations: `Repérage des accès utilisés par les animaux.`,
    precos: [
      { id: 'r26-nuis-grillage', titre: 'Grillage des accès', lots: ['Couvreur-zingueur'], texte: `Nous préconisons la fermeture des accès (grillage des ouvertures, soupiraux et ventilations, remplacement des tuiles manquantes), en conservant la ventilation des combles et des caves.` },
      { id: 'r26-nuis-nettoyage', titre: 'Nettoyage et désinfection', lots: ['Agent de nettoyage'], texte: `Nous préconisons l’évacuation des fientes et des nids, puis le nettoyage et la désinfection des surfaces, par une entreprise équipée (protection respiratoire).` },
      { id: 'r26-nuis-effarouchement', titre: 'Dispositif d’effarouchement', lots: ['Couvreur-zingueur'], texte: `Nous proposons la pose de dispositifs d’effarouchement (pics, fils tendus, filets) sur les zones de repos des oiseaux.` },
    ],
  },
];

const TOUS = [...EAU, ...STRUCTURE, ...PIERRE, ...BOIS, ...CONFORT];

export const TEMPLATES_D: DesordreTemplate[] = TOUS.map((x) => ({
  type: x.type, famille: x.famille, element: x.element, priorite: x.priorite, lot: x.lots[0], lots: x.lots, unite: x.unite,
  constat: x.constat, analyse: x.analyse, investigations: x.investigations,
  preconisation: x.precos[0]?.texte ?? '', prixId: x.prixId, alias: x.alias, ...(x.categorie ? { categorie: x.categorie } : {}),
}));

export const PRECOS_D: PreconisationType[] = TOUS.flatMap((x) => x.precos.map((p) => {
  const lots = p.lots ?? x.lots;
  return { id: p.id, titre: p.titre, famille: x.famille, lot: lots[0], lots, texte: p.texte, pour: [x.type], ...(p.categorie ? { categorie: p.categorie } : {}) };
}));

/** Ancien nom (désordre type ou nom donné dans un dossier) → nouveau désordre type. */
const PAR_ALIAS = new Map<string, string>();
const cle = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’']/g, '\'').replace(/\s+/g, ' ').trim();
for (const t of TEMPLATES_D) { PAR_ALIAS.set(cle(t.type), t.type); for (const a of t.alias ?? []) PAR_ALIAS.set(cle(a), t.type); }
export const nouveauNom = (type: string): string | undefined => PAR_ALIAS.get(cle(type));
export const ELEMENTS_D = ['Cave', 'Fondation', 'Ferronnerie', 'Conduit', 'Réseaux', 'Pan de bois', 'Menuiserie', 'Corniche / bandeau', 'Gouttière / descente'];
