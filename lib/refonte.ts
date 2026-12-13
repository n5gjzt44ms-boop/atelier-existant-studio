/**
 * Refonte de la bibliothèque (lot « biblio-2026-12d-refonte ») : les anciens désordres types sont
 * remplacés par les 34 désordres larges de biblio2026d.ts. Rien n'est perdu :
 * - l'ancien nom devient un alias du nouveau (les dossiers existants retrouvent leur désordre type) ;
 * - les textes personnalisés (différents du texte livré) sont ajoutés au nouveau désordre comme
 *   variantes à barrer (une ligne = une variante) ;
 * - les désordres créés par l'utilisatrice et sans équivalent restent tels quels ;
 * - ses propres préconisations suivent le nouveau nom.
 */
import type { DesordreTemplate } from './templates';
import { TEMPLATES } from './templates';
import type { PreconisationType } from './preconisations';
import { PRECONISATIONS } from './preconisations';
import { TEMPLATES_PLUS, PRECOS_PLUS } from './biblio2026';
import { TEMPLATES_PLUS_B, PRECOS_PLUS_B } from './biblio2026b';
import { TEMPLATES_PLUS_C, PRECOS_PLUS_C } from './biblio2026c';
import { PRECOS_D, TEMPLATES_D, nouveauNom } from './biblio2026d';

const clone = <T,>(v: T): T => JSON.parse(JSON.stringify(v));
const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’']/g, '\'').replace(/[\s.,;:]+$/g, '').replace(/\s+/g, ' ').trim();
const MENTION = /\s*Hypoth[eè]se [àa] v[ée]rifier par investigation sp[ée]cifique\.?/gi;
const lignes = (t: string | undefined) => (t ?? '').replace(MENTION, '').split('\n').map((l) => l.replace(/\s+$/, '')).filter((l) => l.trim() && l.trim() !== '—' && l.trim() !== '…');

/** Textes livrés auparavant, pour reconnaître ce que l'utilisatrice a personnalisé. */
const LIVRES = new Map<string, DesordreTemplate>([...TEMPLATES, ...TEMPLATES_PLUS, ...TEMPLATES_PLUS_B, ...TEMPLATES_PLUS_C].map((t) => [t.type, t]));
const PRECOS_LIVREES = new Set([...PRECONISATIONS, ...PRECOS_PLUS, ...PRECOS_PLUS_B, ...PRECOS_PLUS_C].map((p) => p.id));
const NOUVEAUX = new Set(TEMPLATES_D.map((t) => t.type));

/** Ajoute à `texte` les lignes de `autre` qu'il ne contient pas encore (variantes à barrer). */
export function ajouterVariantes(texte: string, autre: string | undefined): string {
  const deja = new Set(lignes(texte).map((l) => norm(l.replace(/^\s*-\s*/, ''))));
  const plus = lignes(autre).filter((l) => { const k = norm(l.replace(/^\s*-\s*/, '')); if (!k || deja.has(k)) return false; deja.add(k); return true; });
  if (!plus.length) return texte;
  const mention = MENTION.test(texte);
  MENTION.lastIndex = 0;
  const base = texte.replace(MENTION, '').trimEnd();
  return `${base ? `${base}\n` : ''}${plus.join('\n')}${mention ? '\nHypothèse à vérifier par investigation spécifique.' : ''}`;
}

const personnalise = (x: DesordreTemplate, k: 'constat' | 'analyse' | 'investigations') => {
  const l = LIVRES.get(x.type);
  return !l || norm(l[k] ?? '') !== norm(x[k] ?? '');
};

export function refondre<L extends { desordres: DesordreTemplate[]; preconisations: PreconisationType[] }>(lib: L): L {
  const nouveaux = new Map(TEMPLATES_D.map((t) => [t.type, clone(t)]));
  const gardes: DesordreTemplate[] = [];
  for (const x of lib.desordres) {
    const n = nouveauNom(x.type);
    const cible = n ? nouveaux.get(n) : undefined;
    if (!cible) { gardes.push(x); continue; }
    if (x.type !== cible.type || !NOUVEAUX.has(x.type)) cible.alias = Array.from(new Set([...(cible.alias ?? []), x.type, ...(x.alias ?? [])])).filter((a) => a !== cible.type);
    else cible.alias = Array.from(new Set([...(cible.alias ?? []), ...(x.alias ?? [])])).filter((a) => a !== cible.type);
    // Un ancien désordre déjà refondu (même nom que le nouveau) : on garde sa version
    if (NOUVEAUX.has(x.type) && !LIVRES.has(x.type)) { nouveaux.set(n!, { ...x, alias: cible.alias }); continue; }
    for (const k of ['constat', 'analyse', 'investigations'] as const) if (personnalise(x, k)) cible[k] = ajouterVariantes(cible[k], x[k]);
    if (!cible.prixId && x.prixId) cible.prixId = x.prixId;
  }
  const ids = new Set(lib.preconisations.map((p) => p.id));
  const preconisations = [
    ...lib.preconisations.map((p) => {
      if (!p.pour?.length) return p;
      // Ses propres préconisations suivent le nouveau nom ; les anciennes préconisations livrées restent dans le catalogue sans être proposées d'office
      const pour = PRECOS_LIVREES.has(p.id)
        ? p.pour.filter((t) => NOUVEAUX.has(t) || gardes.some((g) => g.type === t))
        : Array.from(new Set(p.pour.map((t) => nouveauNom(t) ?? t)));
      return pour.length === p.pour.length && pour.every((t, i) => t === p.pour![i]) ? p : { ...p, pour };
    }),
    ...PRECOS_D.filter((p) => !ids.has(p.id)).map(clone),
  ];
  return { ...lib, desordres: [...nouveaux.values(), ...gardes], preconisations };
}
