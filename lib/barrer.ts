/**
 * Fiche « à barrer » : quand un désordre type remplit une fiche, toutes ses variantes de constat,
 * d'analyse, d'investigations et de préconisation sont proposées. Chaque variante (une ligne, ou un
 * bloc pour une préconisation) peut être barrée puis remise ; ce qui reste forme le texte de la fiche.
 * Le texte reste modifiable à la main : barrer retire la variante du texte, la remettre la réinsère à sa place.
 */
import type { DeliverableType, Desordre, Solution } from './types';
import type { DesordreTemplate } from './templates';
import type { PreconisationType } from './preconisations';
import { retirerTrous } from './trous';

export type ChampBarrable = 'constat' | 'analyse' | 'investigations' | 'preconisation';
export const CHAMPS_BARRABLES: ChampBarrable[] = ['constat', 'analyse', 'investigations', 'preconisation'];

const MENTION = /\s*Hypoth[eè]se [àa] v[ée]rifier par investigation sp[ée]cifique\.?/g;
const id = () => Math.random().toString(36).slice(2, 10);

/** Variantes d'un texte type : une par ligne (les lignes vides et la mention « hypothèse » sont écartées). */
export const variantesDe = (t: string | undefined): string[] =>
  retirerTrous((t ?? '').replace(MENTION, '')).split('\n').map((l) => l.replace(/\s+$/, '')).filter((l) => l.trim() && l.trim() !== '—');

const precosDe = (t: DesordreTemplate, precos: PreconisationType[]) => {
  const noms = [t.type, ...(t.alias ?? [])];
  return precos.filter((p) => p.pour?.some((x) => noms.includes(x)));
};

/**
 * Remplit les textes d'une fiche avec TOUTES les variantes du désordre type (et toutes ses préconisations),
 * prêtes à être barrées. `champs` limite les champs remplis (par défaut : tous).
 */
export function proposer(d: Desordre, t: DesordreTemplate, precos: PreconisationType[], mode: DeliverableType = 'conseil', champs: (ChampBarrable | 'solutions')[] = ['constat', 'analyse', 'investigations', 'preconisation', 'solutions']): Desordre {
  const propositions: NonNullable<Desordre['propositions']> = { ...(d.propositions ?? {}) };
  const barres: NonNullable<Desordre['barres']> = { ...(d.barres ?? {}) };
  let f: Desordre = { ...d };
  const poser = (k: ChampBarrable, morceaux: string[]) => {
    const l = Array.from(new Set(morceaux.map((x) => x.trim() ? x : '').filter(Boolean)));
    if (!l.length) return;
    propositions[k] = l;
    barres[k] = [];
    f = { ...f, [k]: l.join('\n') };
  };
  const liste = precosDe(t, precos);
  if (champs.includes('constat')) poser('constat', variantesDe(t.constat));
  if (mode !== 'avis') {
    if (champs.includes('analyse')) poser('analyse', variantesDe(t.analyse));
    if (champs.includes('investigations')) poser('investigations', variantesDe(t.investigations));
    if (mode === 'diagnostic') {
      if (champs.includes('solutions')) {
        const sol: Solution[] = liste.length ? liste.map((p) => ({ id: id(), titre: p.titre, texte: retirerTrous(p.texte) })) : t.preconisation ? [{ id: id(), titre: 'Solution proposée', texte: retirerTrous(t.preconisation) }] : [];
        if (sol.length) f = { ...f, solutions: sol, solutionsBarrees: [] };
      }
    } else if (champs.includes('preconisation')) {
      poser('preconisation', liste.length ? liste.map((p) => retirerTrous(p.texte)) : [retirerTrous(t.preconisation)]);
    }
  }
  return { ...f, propositions, barres };
}

/* ─── Barrer / remettre une variante ─── */
const sansEspaces = (s: string) => s.replace(/\s+/g, ' ').trim();

/** Retire un morceau du texte (s'il s'y trouve encore tel quel). */
function retirer(texte: string, morceau: string): string {
  const i = texte.indexOf(morceau);
  if (i < 0) {
    // Morceau retouché à la main d'un espace près : on le cherche ligne à ligne
    const lignes = texte.split('\n');
    const j = lignes.findIndex((l) => sansEspaces(l) === sansEspaces(morceau));
    return j < 0 ? texte : [...lignes.slice(0, j), ...lignes.slice(j + 1)].join('\n');
  }
  const avant = texte.slice(0, i), apres = texte.slice(i + morceau.length);
  return (avant.replace(/\n$/, '') + (avant && apres.replace(/^\n/, '') ? '\n' : '') + apres.replace(/^\n/, '')).replace(/\n{3,}/g, '\n\n').trim();
}

/** Réinsère un morceau à sa place : après la variante précédente encore présente dans le texte. */
function inserer(texte: string, morceau: string, ordre: string[]): string {
  if (texte.includes(morceau)) return texte;
  const k = ordre.indexOf(morceau);
  for (let i = k - 1; i >= 0; i--) {
    const p = texte.indexOf(ordre[i]);
    if (p >= 0) {
      const fin = p + ordre[i].length;
      return `${texte.slice(0, fin)}\n${morceau}${texte.slice(fin).startsWith('\n') ? '' : texte.slice(fin) ? '\n' : ''}${texte.slice(fin)}`;
    }
  }
  return texte.trim() ? `${morceau}\n${texte}` : morceau;
}

export function barrer(d: Desordre, k: ChampBarrable, morceau: string): Desordre {
  const b = d.barres?.[k] ?? [];
  if (b.includes(morceau)) return d;
  return { ...d, [k]: retirer(d[k], morceau), barres: { ...(d.barres ?? {}), [k]: [...b, morceau] } };
}

export function remettre(d: Desordre, k: ChampBarrable, morceau: string): Desordre {
  const b = d.barres?.[k] ?? [];
  return { ...d, [k]: inserer(d[k], morceau, d.propositions?.[k] ?? [morceau]), barres: { ...(d.barres ?? {}), [k]: b.filter((x) => x !== morceau) } };
}

/** Solutions (Diagnostic structurel) : barrer retire la solution du rapport, sans la perdre. */
export function barrerSolution(d: Desordre, solId: string): Desordre {
  const s = (d.solutions ?? []).find((x) => x.id === solId);
  if (!s) return d;
  return { ...d, solutions: (d.solutions ?? []).filter((x) => x.id !== solId), solutionsBarrees: [...(d.solutionsBarrees ?? []), { ...s, recommandee: false }] };
}
export function remettreSolution(d: Desordre, solId: string): Desordre {
  const s = (d.solutionsBarrees ?? []).find((x) => x.id === solId);
  if (!s) return d;
  return { ...d, solutions: [...(d.solutions ?? []), s], solutionsBarrees: (d.solutionsBarrees ?? []).filter((x) => x.id !== solId) };
}

/**
 * Reporte sur une fiche jumelle ce qui a été barré ou remis dans une autre (on barre une seule fois).
 * Les variantes sont reconnues par leur texte : une jumelle dont le texte a été retouché garde ses retouches.
 */
export function reporterBarres(avant: Desordre, apres: Desordre, cible: Desordre): Desordre {
  let y: Desordre = cible;
  for (const k of CHAMPS_BARRABLES) {
    const a = avant.barres?.[k] ?? [], b = apres.barres?.[k] ?? [];
    if (JSON.stringify(a) === JSON.stringify(b)) continue;
    if (!y.propositions?.[k] && apres.propositions?.[k]) y = { ...y, propositions: { ...(y.propositions ?? {}), [k]: apres.propositions[k] } };
    for (const m of b.filter((x) => !a.includes(x))) y = barrer(y, k, m);
    for (const m of a.filter((x) => !b.includes(x))) y = remettre(y, k, m);
  }
  const titres = (l?: Solution[]) => (l ?? []).map((s) => s.titre);
  const ba = titres(avant.solutionsBarrees), bb = titres(apres.solutionsBarrees);
  if (JSON.stringify(ba) !== JSON.stringify(bb)) {
    for (const t of bb.filter((x) => !ba.includes(x))) { const s = (y.solutions ?? []).find((x) => x.titre === t); if (s) y = barrerSolution(y, s.id); }
    for (const t of ba.filter((x) => !bb.includes(x))) { const s = (y.solutionsBarrees ?? []).find((x) => x.titre === t); if (s) y = remettreSolution(y, s.id); }
  }
  return y;
}

/** Ce changement de fiche n'est-il qu'un « barrer / remettre » (sans retouche du texte à la main) ? */
export function seulementBarres(avant: Desordre, apres: Desordre): ChampBarrable[] {
  return CHAMPS_BARRABLES.filter((k) => JSON.stringify(avant.barres?.[k] ?? []) !== JSON.stringify(apres.barres?.[k] ?? []));
}
