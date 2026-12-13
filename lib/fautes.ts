/**
 * Fautes récurrentes relevées dans les textes de l'utilisatrice, corrigées sur demande (bouton de la
 * bibliothèque, « Dupliquer et améliorer » d'un dossier). Les règles sont précises (mot entier, accord
 * complet de la phrase) pour ne jamais modifier un texte juste.
 */
import type { Library } from './library';
import type { Desordre } from './types';

/** Mot entier (les lettres accentuées comptent comme des lettres). */
const mot = (m: string, casse = true) => new RegExp(`(?<!\\p{L})${m}(?!\\p{L})`, casse ? 'gu' : 'giu');
const R: [RegExp, string][] = [
  [mot('qu[’\']aucunes infiltrations d[’\']eau n[’\']est possibles', false), 'qu’aucune infiltration d’eau n’est possible'],
  [mot('Aucuns d[ée]sordres n[’\']est a signaler'), 'Aucun désordre n’est à signaler'],
  [mot('aucuns d[ée]sordres n[’\']est a signaler'), 'aucun désordre n’est à signaler'],
  [mot('Aucunes traces ([^.\\n]*?) n[’\']a [ée]t[ée] observ[ée]e?s?'), 'Aucune trace $1 n’a été observée'],
  [mot('aucunes traces ([^.\\n]*?) n[’\']a [ée]t[ée] observ[ée]e?s?'), 'aucune trace $1 n’a été observée'],
  [mot('Observations impossible'), 'Observation impossible'],
  [mot('observations impossible'), 'observation impossible'],
  [mot('pr[ée]sentants'), 'présentant'],
  [mot('Elements'), 'Éléments'],
  [mot('Element'), 'Élément'],
  [mot('adga[çc]eante?s?'), 'adjacents'],
  [mot('empech[ée]s'), 'empêchés'],
  [mot('d[ûu] au manque'), 'due au manque'],
  [mot('celon'), 'selon'],
  [mot('Celon'), 'Selon'],
  [mot('p[ée]r[ée]nit[ée]'), 'pérennité'],
  [mot('p[ée]r[ée]niser'), 'pérenniser'],
  [mot('fuîtes'), 'fuites'],
  [mot('fuîte'), 'fuite'],
  [mot('br[ée]sentes'), 'présentes'],
  [mot('rejointement'), 'rejointoiement'],
  [mot('Rejointement'), 'Rejointoiement'],
];

/** Corrige les fautes récurrentes d'un texte. */
export function corrigerTexte(t: string): string {
  let s = t;
  for (const [r, v] of R) s = s.replace(r, v);
  return s;
}

export const corrigerFiche = (d: Desordre): Desordre => ({
  ...d,
  constat: corrigerTexte(d.constat), analyse: corrigerTexte(d.analyse), investigations: corrigerTexte(d.investigations), preconisation: corrigerTexte(d.preconisation),
  type: corrigerTexte(d.type),
  aVerifierPrecision: d.aVerifierPrecision ? corrigerTexte(d.aVerifierPrecision) : d.aVerifierPrecision,
  solutions: d.solutions?.map((s) => ({ ...s, titre: corrigerTexte(s.titre), texte: corrigerTexte(s.texte) })),
  propositions: d.propositions ? Object.fromEntries(Object.entries(d.propositions).map(([k, l]) => [k, (l ?? []).map(corrigerTexte)])) : d.propositions,
  barres: d.barres ? Object.fromEntries(Object.entries(d.barres).map(([k, l]) => [k, (l ?? []).map(corrigerTexte)])) : d.barres,
});

/** Corrections proposées pour la bibliothèque : la liste (avant → après) et la bibliothèque corrigée. */
export function corrigerBibliotheque(lib: Library): { changements: { ou: string; avant: string; apres: string }[]; lib: Library } {
  const changements: { ou: string; avant: string; apres: string }[] = [];
  const c = (ou: string, t: string) => { const n = corrigerTexte(t ?? ''); if (n !== t) changements.push({ ou, avant: t, apres: n }); return n; };
  const out: Library = {
    ...lib,
    desordres: lib.desordres.map((t) => ({
      ...t,
      type: c('Désordre type', t.type),
      constat: c(`${t.type} — constat`, t.constat), analyse: c(`${t.type} — analyse`, t.analyse),
      investigations: c(`${t.type} — investigations`, t.investigations), preconisation: c(`${t.type} — préconisation`, t.preconisation),
    })),
    preconisations: lib.preconisations.map((p) => ({ ...p, titre: c('Préconisation type', p.titre), texte: c(`${p.titre} — texte`, p.texte), pour: p.pour?.map(corrigerTexte) })),
    phrases: Object.fromEntries(Object.entries(lib.phrases).map(([k, l]) => [k, Array.from(new Set((l ?? []).map((x) => c('Phrase type', x))))])) as Library['phrases'],
  };
  return { changements, lib: out };
}
