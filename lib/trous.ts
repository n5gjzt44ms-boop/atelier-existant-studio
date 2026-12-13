/**
 * « Trous » des textes types : passages à compléter marqués « … » (mesures, listes de choix,
 * « Traversante : … »). Quand ils ne sont pas remplis, on les retire pour ne garder que des phrases
 * complètes, au lieu de laisser l'utilisatrice les effacer à la main à chaque fiche.
 */

const T = '…';

/** Le texte contient-il encore un passage à compléter ? */
export const aDesTrous = (t: string | undefined) => !!t && t.includes(T);

/** Retire les passages « … » non complétés et remet la ponctuation en ordre. */
export function retirerTrous(texte: string | undefined): string {
  if (!texte || !texte.includes(T)) return texte ?? '';
  // Un texte réduit à « … » (désordre type vide) : rien à garder.
  if (texte.replace(/[\s….]/g, '') === '') return '';
  return texte.split('\n').map(ligne).filter((l) => l.trim()).join('\n').trim();
}

const UNITE = '(?:m²|m2|m³|mm|cm|ml|m)(?=[\\s.,;:)]|$)';
const MESURE = `(?:≈|~)?\\s*…\\s*${UNITE}`;
/** Noms de mesure qui n'ont plus de sens sans leur valeur (« , longueur ≈ … m ») */
const NOM_MESURE = '(?:profondes de|longueur|ouverture(?: maximale)?|profondeur(?: des pertes)?|flèche estimée|déformation|déversement des murs porteurs|perte de matière estimée à|ventre de)';

function ligne(l: string): string {
  if (!l.includes(T)) return l;
  let s = l;
  // 1. Parenthèses à compléter : « (…) », « (… mm) », « (pièce …) », « (…, zone exposée) »
  s = s.replace(/\s*\([^()]*…[^()]*\)/g, '');
  // 2. « … (exemples) » : après une préposition, on garde les exemples entre parenthèses
  //    (« taches en … (angles, plafond) » → « taches (angles, plafond) ») ; sinon ils remplacent les points
  //    (« présentant … (épaufrures, fissures) » → « présentant épaufrures, fissures »).
  s = s.replace(/\s+(?:en|sur|sous|dans)\s+…\s*(\([^()/]+\))/gi, ' $1');
  s = s.replace(/…\s*\(([^()/]+)\)/g, '$1');
  // « présentant … (a / b / c) », « Présence de … (a / b) » : la phrase n'a de sens qu'avec les choix
  s = s.replace(/(présentant|présence de|\s:)\s*…\s*\(([^()]*\s\/\s[^()]*)\)/gi, (_, v: string, l: string) => {
    const x = l.split(/\s*\/\s*/);
    return `${v.trim() === ':' ? ' :' : v} ${x.length > 1 ? `${x.slice(0, -1).join(', ')} ou ${x[x.length - 1]}` : x[0]}`;
  });
  // 3. Listes de choix « (ciment / chaux / plâtre) » : à choisir, donc retirées si non choisies
  s = s.replace(/\s*\([^()]*\s\/\s[^()]*\)/g, '');
  // 4. Mesures non remplies
  s = s.replace(new RegExp(`([,;]\\s*)${NOM_MESURE}\\s*${MESURE}`, 'g'), '$1');
  s = s.replace(new RegExp(`\\s*d’ouverture\\s*${MESURE}`, 'g'), '');
  s = s.replace(new RegExp(`,?\\s*(?:sur une hauteur d’environ|sur une hauteur de|sur environ|jusqu’à|d’environ|environ|sur|à|de|à environ)?\\s*${MESURE}(?:\\s+(?:du sol|de hauteur|d’épaisseur))?`, 'g'), '');
  s = s.replace(/\s*(?:de\s*)?≈\s*…/g, '');
  // 5. « Libellé : … » (on sépare d'abord « … Libellé » en deux phrases)
  //    (« Traversante : … », « fissures et décollements : … ») : proposition retirée
  s = s.replace(/…\s+(?=[A-ZÀ-Ý])/g, '…. ');
  for (let i = 0; i < 3; i++) s = s.replace(/(^|[.;,]\s*)[^.;,:…]{1,60}?\s*:\s*…\s*(?=$|[.;,])/g, '$1');
  s = s.replace(/\s*:\s*…/g, '');
  // 6. « … » restant : on l'enlève avec sa préposition (« sous … », « située … »)
  s = s.replace(/(?:\s+(?:située?|sur|sous|en|à|au|de|du|des|entre|vers|dans|et sur|principalement|profondes))?\s*…/gi, '');
  return propre(s);
}

function propre(s: string): string {
  return s
    .replace(/\s+([,.)])/g, '$1')
    .replace(/,(\s*,)+/g, ',')
    .replace(/,\s*(?:principalement|profondes)(?=\s*[.;]|$)/gi, '')
    .replace(/\(\s*\)/g, '')
    .replace(/,\s*([.;:])/g, '$1')
    .replace(/([.;:])\s*[,;:.]+/g, '$1')
    .replace(/(^|[.;]\s*)[,;:]\s*/g, '$1')
    .replace(/\s*[;,:]\s*$/g, '.')
    .replace(/\s*;\s*/g, ' ; ')
    .replace(/\s*:\s*/g, ' : ')
    .replace(/\s{2,}/g, ' ')
    .replace(/\s+\./g, '.')
    .replace(/(^|[.!?]\s+)([a-zà-ÿ])/g, (_, a: string, c: string) => a + c.toUpperCase())
    .split(/(?<=\.)\s+/).filter((p) => /[A-Za-zÀ-ÿ]{3}/.test(p)).join(' ')
    .trim()
    .replace(/^([^.!?]*[A-Za-zÀ-ÿ»)])$/, '$1.');
}
