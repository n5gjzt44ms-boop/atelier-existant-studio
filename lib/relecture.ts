/**
 * « Relecture avant envoi » : une liste unique de ce qui reste à faire ou à vérifier dans un dossier.
 * Les incohérences sont seulement SIGNALÉES : rien n'est corrigé tout seul (les priorités en particulier).
 */
import type { Desordre, Dossier, Priority } from './types';
import { choixDe } from './choix';
import { nouveauNom } from './biblio2026d';
import { PRIORITY } from './constants';
import { sansAccent } from './catalogue';

export type Categorie = 'textes' | 'relire' | 'incoherences' | 'noms';
export interface Point {
  id: string;
  categorie: Categorie;
  texte: string;
  /** Où aller pour corriger */
  cible: { step: string; desordre?: string; champ?: string };
  /** Action proposée (l'utilisatrice décide) */
  action?: { libelle: string; appliquer: (d: Dossier) => Dossier };
}

export const CATEGORIES: Record<Categorie, string> = {
  textes: 'Textes manquants ou à compléter',
  relire: 'Fiches à relire',
  incoherences: 'Incohérences à vérifier',
  noms: 'Noms proches à unifier',
};

const vide = (t?: string) => !t || !t.trim() || t.trim() === '—';
const CHAMPS: [keyof Desordre & ('constat' | 'analyse' | 'investigations' | 'preconisation'), string][] = [['constat', 'constat'], ['analyse', 'analyse'], ['investigations', 'investigations'], ['preconisation', 'préconisation']];
const etiquette = (d: Desordre, zone?: string) => `${d.numero}${d.type && d.type !== 'À qualifier' ? ` — ${d.type}` : ''}${d.zoneCode ? ` (${d.zoneCode}${zone ? ` ${zone}` : ''})` : ''}`;
const RIEN = /aucun d[ée]sordre|rien [àa] signaler|n[’']est [àa] signaler|zone [àa] surveiller|[àa] surveiller|sans gravit[ée]|stabilis[ée]/i;
const SANS_DELAI = /sans d[ée]lai|imm[ée]diat|en urgence|d[’']urgence/i;

export function relecture(dossier: Dossier): Point[] {
  const p: Point[] = [];
  const diag = dossier.type === 'diagnostic';
  const avis = dossier.type === 'avis';
  const zoneNom = (c: string) => dossier.zones.find((z) => z.code === c)?.nom?.trim();
  const fiche = (d: Desordre, champ?: string) => ({ step: 'desordres', desordre: d.id, champ });

  for (const d of dossier.desordres) {
    const e = etiquette(d, zoneNom(d.zoneCode));
    if (!d.type.trim() || d.type === 'À qualifier') p.push({ id: `qualifier-${d.id}`, categorie: 'relire', texte: `${e} : désordre « À qualifier », à nommer.`, cible: fiche(d) });
    if (d.aRelire) p.push({ id: `relire-${d.id}`, categorie: 'relire', texte: `${e} : texte pré-rédigé pas encore relu.`, cible: fiche(d) });
    if (vide(d.constat)) p.push({ id: `constat-${d.id}`, categorie: 'textes', texte: `${e} : constat vide.`, cible: fiche(d, 'constat') });
    if (!avis && vide(d.analyse)) p.push({ id: `analyse-${d.id}`, categorie: 'textes', texte: `${e} : analyse vide.`, cible: fiche(d, 'analyse') });
    if (!avis && (diag ? !(d.solutions ?? []).some((s) => s.texte.trim() || s.titre.trim()) && vide(d.preconisation) : vide(d.preconisation)))
      p.push({ id: `preco-${d.id}`, categorie: 'textes', texte: `${e} : aucune préconisation.`, cible: fiche(d, 'preconisation') });
    const textes: [string, string][] = [...CHAMPS.map(([k, n]) => [n, d[k]] as [string, string]), ...(d.solutions ?? []).map((s, i) => [`solution ${String.fromCharCode(65 + i)}`, `${s.titre}\n${s.texte}`] as [string, string])];
    const trous = textes.filter(([, t]) => t?.includes('…')).map(([n]) => n);
    if (trous.length) p.push({ id: `trous-${d.id}`, categorie: 'textes', texte: `${e} : « … » restant${trous.length > 1 ? 's' : ''} dans ${trous.join(', ')}.`, cible: fiche(d, CHAMPS.find(([, n]) => n === trous[0])?.[0]) });
    const choix = textes.filter(([, t]) => choixDe(t).length).map(([n]) => n);
    if (choix.length) p.push({ id: `choix-${d.id}`, categorie: 'textes', texte: `${e} : choix « (a / b) » à faire dans ${choix.join(', ')}.`, cible: fiche(d, CHAMPS.find(([, n]) => n === choix[0])?.[0]) });
    if (d.aVerifier && vide(d.aVerifierPrecision) && vide(d.investigations) && !avis)
      p.push({ id: `verif-${d.id}`, categorie: 'textes', texte: `${e} : hypothèse à vérifier sans précision (ce qui reste à vérifier, ou l’investigation à mener).`, cible: fiche(d, 'analyse') });
    // Incohérences : signalées, jamais corrigées seules
    if (d.priorite === 'P1' && RIEN.test(`${d.analyse}\n${d.constat}`))
      p.push({ id: `urgent-${d.id}`, categorie: 'incoherences', texte: `${e} : classé « ${PRIORITY.P1.label} » alors que le texte dit « ${(`${d.analyse}\n${d.constat}`.match(RIEN)?.[0] ?? '').trim()} ». À confirmer.`, cible: fiche(d, 'analyse') });
    if (diag) for (const s of d.solutions ?? []) if (SANS_DELAI.test(`${s.titre} ${s.texte}`) && !s.recommandee)
      p.push({ id: `sansdelai-${d.id}-${s.id}`, categorie: 'incoherences', texte: `${e} : la solution « ${s.titre || s.texte.slice(0, 50)} » est à faire « sans délai » mais n’est pas marquée « recommandée ».`, cible: fiche(d, 'preconisation') });
  }

  // Même désordre, priorités différentes selon les zones
  const parType = new Map<string, Desordre[]>();
  for (const d of dossier.desordres) if (d.type.trim() && d.type !== 'À qualifier') parType.set(d.type, [...(parType.get(d.type) ?? []), d]);
  for (const [type, l] of parType) {
    const prios = [...new Set(l.map((d) => d.priorite))];
    if (prios.length < 2) continue;
    const detail = (['P1', 'P2', 'P3'] as Priority[]).filter((x) => prios.includes(x)).map((x) => `${PRIORITY[x].label} : ${l.filter((d) => d.priorite === x).map((d) => d.numero).join(', ')}`).join(' ; ');
    p.push({ id: `prios-${type}`, categorie: 'incoherences', texte: `« ${type} » n’a pas la même priorité dans toutes les zones (${detail}). Normal si la gravité diffère ; sinon, à harmoniser.`, cible: fiche(l[0]) });
  }

  // Noms proches : plusieurs noms pour un même désordre type de la bibliothèque
  const parNouveau = new Map<string, string[]>();
  for (const type of parType.keys()) { const n = nouveauNom(type); if (n) parNouveau.set(n, [...(parNouveau.get(n) ?? []), type]); }
  for (const [n, noms] of parNouveau) {
    if (noms.length < 2 && noms[0] === n) continue;
    const autres = noms.filter((x) => x !== n);
    if (!autres.length) continue;
    p.push({
      id: `noms-${n}`, categorie: 'noms',
      texte: noms.length > 1
        ? `${noms.map((x) => `« ${x} »`).join(', ')} : même désordre type dans la bibliothèque, « ${n} ».`
        : `« ${noms[0]} » s’appelle maintenant « ${n} » dans la bibliothèque.`,
      cible: fiche(parType.get(noms[0])![0]),
      action: { libelle: `Tout renommer « ${n} »`, appliquer: (d) => renommerTypes(d, autres, n) },
    });
  }

  // Synthèse
  if (vide(dossier.conclusion.bilan)) p.push({ id: 'bilan', categorie: 'textes', texte: `${diag ? 'Bilan structurel' : 'Avis général'} vide (étape Synthèse).`, cible: { step: 'synthese' } });
  if (vide(dossier.conclusion.conclusion)) p.push({ id: 'conclusion', categorie: 'textes', texte: 'Conclusion et orientation vides (étape Synthèse).', cible: { step: 'synthese' } });
  for (const [k, v] of [['bilan', dossier.conclusion.bilan], ['conclusion', dossier.conclusion.conclusion]] as const) if (v.includes('…')) p.push({ id: `trous-${k}`, categorie: 'textes', texte: `« … » restant dans ${k === 'bilan' ? 'le bilan' : 'la conclusion'} (étape Synthèse).`, cible: { step: 'synthese' } });
  return p;
}

/** Renomme des désordres (fiches) : seulement le nom, rien d'autre (priorités et textes conservés). */
export function renommerTypes(d: Dossier, anciens: string[], nouveau: string): Dossier {
  const a = new Set(anciens.map((x) => sansAccent(x)));
  return { ...d, desordres: d.desordres.map((x) => (a.has(sansAccent(x.type)) ? { ...x, type: nouveau } : x)) };
}

/* ─── Orthographe de tout le dossier ─── */
export interface ChampTexte { cle: string; libelle: string; texte: string; cible: Point['cible'] }

/** Tous les textes du rapport, avec de quoi les retrouver et les corriger. */
export function textesDuDossier(dossier: Dossier): ChampTexte[] {
  const out: ChampTexte[] = [];
  const add = (cle: string, libelle: string, texte: string | undefined, cible: Point['cible']) => { if (texte && texte.trim()) out.push({ cle, libelle, texte, cible }); };
  const m = dossier.meta;
  add('meta.objetMission', 'Objet de la mission', m.objetMission, { step: 'projet' });
  add('meta.conditionsAcces', 'Conditions d’accès', m.conditionsAcces, { step: 'projet' });
  add('meta.limitesVisite', 'Limites de la visite', m.limitesVisite, { step: 'projet' });
  for (const k of ['typologie', 'systemeConstructif', 'materiaux', 'historique', 'abords', 'geotechnique'] as const) add(`contexte.${k}`, 'Contexte', dossier.contexte[k], { step: 'contexte' });
  for (const z of dossier.zones) add(`zone.${z.code}`, `Zone ${z.code}`, z.observations, { step: 'zones' });
  for (const d of dossier.desordres) {
    for (const [k, n] of CHAMPS) add(`d.${d.id}.${k}`, `${d.numero} — ${n}`, d[k], { step: 'desordres', desordre: d.id, champ: k });
    add(`d.${d.id}.aVerifierPrecision`, `${d.numero} — à vérifier`, d.aVerifierPrecision, { step: 'desordres', desordre: d.id, champ: 'analyse' });
    for (const s of d.solutions ?? []) { add(`s.${d.id}.${s.id}.titre`, `${d.numero} — titre de solution`, s.titre, { step: 'desordres', desordre: d.id, champ: 'preconisation' }); add(`s.${d.id}.${s.id}.texte`, `${d.numero} — solution`, s.texte, { step: 'desordres', desordre: d.id, champ: 'preconisation' }); }
  }
  add('avisTiers', 'Avis aux tiers', dossier.avisTiers, { step: 'mesures' });
  add('conclusion.bilan', 'Bilan', dossier.conclusion.bilan, { step: 'synthese' });
  add('conclusion.conclusion', 'Conclusion', dossier.conclusion.conclusion, { step: 'synthese' });
  return out;
}

/** Remplace le texte d'un champ (repéré par sa clé). */
export function ecrireTexte(dossier: Dossier, cle: string, texte: string): Dossier {
  const [a, b, c, e] = cle.split('.');
  if (a === 'meta') return { ...dossier, meta: { ...dossier.meta, [b]: texte } };
  if (a === 'contexte') return { ...dossier, contexte: { ...dossier.contexte, [b]: texte } };
  if (a === 'zone') return { ...dossier, zones: dossier.zones.map((z) => (z.code === cle.slice(5) ? { ...z, observations: texte } : z)) };
  if (a === 'avisTiers') return { ...dossier, avisTiers: texte };
  if (a === 'conclusion') return { ...dossier, conclusion: { ...dossier.conclusion, [b]: texte } };
  if (a === 'd') return { ...dossier, desordres: dossier.desordres.map((x) => (x.id === b ? { ...x, [c]: texte } : x)) };
  if (a === 's') return { ...dossier, desordres: dossier.desordres.map((x) => (x.id === b ? { ...x, solutions: (x.solutions ?? []).map((s) => (s.id === c ? { ...s, [e]: texte } : s)) } : x)) };
  return dossier;
}
export function lireTexte(dossier: Dossier, cle: string): string {
  return textesDuDossier(dossier).find((x) => x.cle === cle)?.texte ?? '';
}
