/**
 * Numéros de page dans l'aperçu : on refait à l'écran le découpage du PDF (paged.js), sans le lancer.
 * Chaque partie commence sur une nouvelle feuille ; une feuille offre 263 mm utiles (A4 moins les marges
 * 16 mm / 18 mm) ; un bloc « insécable » (.keep, photo, ligne de tableau, titre) qui déborde part entier
 * sur la feuille suivante ; un paragraphe peut se couper entre deux feuilles.
 */
const UTILE = 263; // mm
const HAUT = 16; // marge haute dans l'aperçu (mm)
/** Bloc insécable d’une fiche (en-tête, constat, analyse…) en bas de feuille : le PDF le repousse dès qu’il frôle la marge (arrondis de mise en page) */
const MARGE = 5; // mm

const INSECABLES = new Set(['TR', 'IMG', 'FIGURE', 'H1', 'H2', 'H3', 'H4', 'HEADER', 'LI', 'svg']);

/** Blocs de la page dans l'ordre de lecture, avec leur position (mm depuis le haut de la page). */
function blocs(page: HTMLElement, mm: number) {
  const haut = page.getBoundingClientRect().top;
  const out: { t: number; b: number; secable: boolean; marge: number; lignes?: { t: number; b: number }[] }[] = [];
  /** Lignes d'un paragraphe : le PDF coupe un paragraphe entre deux lignes, jamais au milieu d'une ligne. */
  const lignesDe = (el: Element) => {
    const rg = document.createRange();
    rg.selectNodeContents(el);
    const l: { t: number; b: number }[] = [];
    for (const r of rg.getClientRects()) {
      if (!r.height) continue;
      const t = (r.top - haut) / mm, b = (r.bottom - haut) / mm;
      const der = l[l.length - 1];
      if (der && t < der.b - 0.3) { der.b = Math.max(der.b, b); continue; }
      l.push({ t, b });
    }
    return l;
  };
  const visiter = (el: Element) => {
    if (el.classList.contains('folio') || el.classList.contains('reperes-pages')) return;
    const r = el.getBoundingClientRect();
    if (!r.height) return;
    const enfantsBlocs = [...el.children].filter((c) => { const d = getComputedStyle(c).display; return d !== 'inline' && d !== 'none' && (c as HTMLElement).getBoundingClientRect().height > 0; });
    const insecable = el.classList.contains('keep') || INSECABLES.has(el.tagName) || getComputedStyle(el).breakInside === 'avoid';
    if (insecable || !enfantsBlocs.length || el.tagName === 'P') {
      out.push({ t: (r.top - haut) / mm, b: (r.bottom - haut) / mm, secable: !insecable, marge: el.classList.contains('keep') && el.closest('.fiche-flux') ? MARGE : -0.5, lignes: insecable ? undefined : lignesDe(el) });
      return;
    }
    enfantsBlocs.forEach(visiter);
  };
  [...page.children].forEach(visiter);
  return out.sort((a, b) => a.t - b.t);
}

/** Nombre de feuilles d'une partie et positions (mm, dans l'aperçu) où commence chaque feuille suivante. */
export function feuillesDe(page: HTMLElement): { n: number; coupures: number[] } {
  const mm = page.getBoundingClientRect().width / 210;
  if (!mm || page.classList.contains('cover')) return { n: 1, coupures: [] };
  let decalage = 0; // espace ajouté par les blocs repoussés sur la feuille suivante
  let fin = HAUT + UTILE; // bas de la feuille courante (coordonnées décalées)
  const coupures: number[] = [];
  for (const x of blocs(page, mm)) {
    const t = x.t + decalage, b = x.b + decalage;
    if (b <= fin - x.marge) continue;
    if (!x.secable && x.b - x.t <= UTILE && t > fin - UTILE + 1) {
      // Bloc entier sur la feuille suivante
      coupures.push(x.t);
      decalage += fin - t;
      fin += UTILE;
      continue;
    }
    // Paragraphe coupé entre deux lignes : la ligne qui déborde part en haut de la feuille suivante
    if (x.secable && x.lignes && x.lignes.length > 1) {
      for (const l of x.lignes) {
        if (l.b + decalage <= fin + 0.5) continue;
        coupures.push(l.t);
        decalage += fin - (l.t + decalage);
        fin += UTILE;
      }
      continue;
    }
    // Bloc plus haut qu'une feuille
    while (b > fin + 0.5) { coupures.push(fin - decalage); fin += UTILE; }
  }
  return { n: coupures.length + 1, coupures };
}
