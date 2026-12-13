/**
 * « Dupliquer et améliorer » : crée une COPIE d'un dossier (indice suivant) et l'améliore avec la
 * nouvelle bibliothèque. L'original n'est jamais modifié.
 * Dans la copie :
 * - les désordres prennent les nouveaux noms unifiés (anciens noms → alias) ;
 * - les fautes récurrentes sont corrigées ;
 * - les fiches vides sont pré-remplies depuis la bibliothèque (toutes les variantes, à barrer) et marquées « à relire » ;
 * - les préconisations de la nouvelle bibliothèque sont proposées : à barrer dans une fiche vide, ou à
 *   remettre d'un clic (↺) quand la fiche a déjà ses propres préconisations ;
 * - photos, zones, textes personnels et PRIORITÉS sont conservés ; les incohérences sont seulement
 *   signalées dans « Relecture avant envoi ».
 */
import type { Desordre, Dossier, Solution } from './types';
import type { Library } from './library';
import { nouveauNom } from './biblio2026d';
import { corrigerFiche, corrigerTexte } from './fautes';
import { completerFiche, modeleDe } from './fiches';
import { retirerTrous } from './trous';

const id = () => Math.random().toString(36).slice(2, 14);
const clone = <T,>(v: T): T => JSON.parse(JSON.stringify(v));
const sansAcc = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, ' ').trim();
const CHAMPS = ['constat', 'analyse', 'investigations', 'preconisation'] as const;

export function indiceSuivant(v: string | undefined): string {
  const n = parseInt(v ?? '', 10);
  if (!Number.isNaN(n)) return String(n + 1);
  if (v && /^[A-Y]$/i.test(v)) return String.fromCharCode(v.toUpperCase().charCodeAt(0) + 1);
  return '2';
}

function ameliorerFiche(src: Desordre, lib: Library, mode: Dossier['type']): Desordre {
  let f: Desordre = corrigerFiche(clone(src));
  // Nouveau nom unifié (l'ancien reste un alias du désordre type) ; la priorité ne change pas
  const nn = nouveauNom(f.type);
  const t = nn ? lib.desordres.find((x) => x.type === nn) : modeleDe(lib, f.type)?.t;
  if (nn && t) f = { ...f, type: nn, famille: t.famille };
  // Textes déjà rédigés : ils ne seront jamais remplacés par la synchronisation entre fiches
  const perso: string[] = CHAMPS.filter((k) => f[k].trim());
  if ((f.solutions ?? []).length) perso.push('solutions');
  f = { ...f, perso: Array.from(new Set([...(f.perso ?? []), ...perso, 'priorite', 'phase'])) };
  if (!t) return f;
  // Fiches vides : pré-remplies depuis la bibliothèque, à relire
  const c = completerFiche({ ...f, type: t.type }, lib, mode);
  const textes = c.champs.some((x) => ['constat', 'analyse', 'investigations', 'préconisation', 'solutions'].includes(x));
  if (c.champs.length) f = { ...c.fiche, priorite: src.priorite, phase: src.phase, aRelire: textes || !!src.aRelire };
  // Préconisations de la nouvelle bibliothèque déjà rédigées par l'utilisatrice : les autres sont proposées, à remettre d'un clic
  const precos = lib.preconisations.filter((p) => p.pour?.some((x) => x === t.type || (t.alias ?? []).includes(x)));
  if (mode === 'diagnostic' && perso.includes('solutions')) {
    const deja = new Set((f.solutions ?? []).map((s) => sansAcc(s.titre)));
    const plus: Solution[] = precos.filter((p) => !deja.has(sansAcc(p.titre))).map((p) => ({ id: id(), titre: p.titre, texte: retirerTrous(p.texte) }));
    if (plus.length) f = { ...f, solutionsBarrees: [...(f.solutionsBarrees ?? []), ...plus] };
  } else if (mode !== 'diagnostic' && mode !== 'avis' && perso.includes('preconisation')) {
    const texte = f.preconisation;
    const autres = precos.map((p) => retirerTrous(p.texte)).filter((x) => !texte.includes(x.split('\n')[0]));
    if (autres.length) f = { ...f, propositions: { ...(f.propositions ?? {}), preconisation: [texte, ...autres] }, barres: { ...(f.barres ?? {}), preconisation: autres } };
  }
  return f;
}

/** La copie améliorée (l'original n'est pas touché). */
export function dupliquerEtAmeliorer(src: Dossier, lib: Library): Dossier {
  const d = clone(src);
  const now = new Date().toISOString();
  return {
    ...d,
    id: id(),
    version: indiceSuivant(src.version),
    status: 'brouillon',
    createdAt: now,
    updatedAt: now,
    affaireId: src.affaireId ?? src.id,
    origine: { id: src.id, version: src.version },
    dates: {},
    // Devis et factures restent sur le dossier d'origine (pas de double comptage) ; les versions envoyées aussi
    commercial: { devis: [], factures: [], dateRendu: src.commercial?.dateRendu },
    classeur: d.classeur ? { ...d.classeur, versions: [] } : d.classeur,
    zones: d.zones.map((z) => ({ ...z, nom: corrigerTexte(z.nom), observations: corrigerTexte(z.observations) })),
    conclusion: { bilan: corrigerTexte(d.conclusion.bilan), conclusion: corrigerTexte(d.conclusion.conclusion) },
    desordres: d.desordres.map((x) => ameliorerFiche(x, lib, src.type)),
  };
}

/** Résumé de ce que la copie change, pour l'afficher avant de la créer. */
export function resumeAmelioration(src: Dossier, lib: Library): { renommes: number; corriges: number; completes: number } {
  const copie = dupliquerEtAmeliorer(src, lib);
  let renommes = 0, corriges = 0, completes = 0;
  src.desordres.forEach((x, i) => {
    const y = copie.desordres[i];
    if (y.type !== x.type) renommes++;
    if (CHAMPS.some((k) => corrigerTexte(x[k]) !== x[k])) corriges++;
    if (CHAMPS.some((k) => !x[k].trim() && y[k].trim()) || (!(x.solutions ?? []).length && (y.solutions ?? []).length)) completes++;
  });
  return { renommes, corriges, completes };
}
