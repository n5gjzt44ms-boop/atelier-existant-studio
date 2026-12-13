/**
 * Listes de choix des textes types : « (bois / pierre / métal) ». Dans la fiche, chaque option devient
 * une étiquette que l'on écarte d'un clic ; quand il n'en reste qu'une, elle s'intègre au texte sans
 * parenthèses (« Linteau (bois / métal) dégradé » → « Linteau bois dégradé »).
 */

const RE = /(?:…\s*)?\(([^()\n]*?\s\/\s[^()\n]*?)\)/g;

export interface ListeChoix { brut: string; options: string[]; debut: number }

/** Listes de choix encore présentes dans un texte. */
export function choixDe(texte: string | undefined): ListeChoix[] {
  if (!texte) return [];
  const out: ListeChoix[] = [];
  for (const m of texte.matchAll(RE)) out.push({ brut: m[0], options: m[1].split(/\s+\/\s+/).map((x) => x.trim()).filter(Boolean), debut: m.index ?? 0 });
  return out;
}

const remplacer = (texte: string, l: ListeChoix, par: string) => {
  let t = texte.slice(0, l.debut) + par + texte.slice(l.debut + l.brut.length);
  // Majuscule en début de ligne ou de phrase
  if (par && /(^|[\n.!?])\s*(-\s+)?$/.test(texte.slice(0, l.debut))) t = t.slice(0, l.debut) + par.charAt(0).toUpperCase() + par.slice(1) + t.slice(l.debut + par.length);
  return t.replace(/ {2,}/g, ' ');
};

/** Écarte une option ; s'il n'en reste qu'une, elle remplace la liste (sans parenthèses). */
export function ecarter(texte: string, l: ListeChoix, option: string): string {
  const reste = l.options.filter((o) => o !== option);
  if (!reste.length) return remplacer(texte, l, '').replace(/\s+([,.;:])/g, '$1');
  return remplacer(texte, l, reste.length === 1 ? reste[0] : `(${reste.join(' / ')})`);
}

/** Garde une seule option (double-clic). */
export function garder(texte: string, l: ListeChoix, option: string): string {
  return remplacer(texte, l, option);
}
