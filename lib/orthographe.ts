/**
 * Correcteur d'orthographe et de grammaire : service gratuit LanguageTool (api.languagetool.org),
 * limité à quelques vérifications par minute. Le navigateur souligne aussi les fautes en rouge
 * (clic droit pour les suggestions).
 */
export interface Correction { offset: number; length: number; message: string; extrait: string; suggestions: string[] }

export async function verifierTexte(texte: string): Promise<Correction[]> {
  const body = new URLSearchParams({ text: texte, language: 'fr', level: 'default' });
  const r = await fetch('https://api.languagetool.org/v2/check', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded', Accept: 'application/json' }, body });
  if (r.status === 429) throw new Error('Trop de vérifications d’affilée : réessayez dans une minute.');
  if (!r.ok) throw new Error('Le correcteur ne répond pas (connexion internet ?).');
  const j = await r.json();
  return (j.matches ?? []).map((m: { offset: number; length: number; message: string; replacements: { value: string }[] }) => ({
    offset: m.offset, length: m.length, message: m.message, extrait: texte.slice(m.offset, m.offset + m.length),
    suggestions: (m.replacements ?? []).slice(0, 4).map((x) => x.value),
  }));
}

/** Applique une correction (les autres décalages sont recalculés par l'appelant). */
export const appliquer = (texte: string, c: Correction, s: string) => texte.slice(0, c.offset) + s + texte.slice(c.offset + c.length);

/* ─── Tout le dossier en un clic ─── */
export interface Faute extends Correction { cles: string[]; texte: string }
const SEP = '\n\n¶\n\n';
const TAILLE = 12000; // caractères par requête (le service accepte 20 ko)
const PAUSE = 3500; // ms entre deux requêtes (limite gratuite : 20 par minute)
const attendre = (ms: number) => new Promise((r) => setTimeout(r, ms));

/**
 * Vérifie tous les textes d'un dossier : les textes identiques (fiches synchronisées) ne sont vérifiés
 * qu'une fois, et les textes sont regroupés en quelques requêtes envoyées l'une après l'autre
 * (file d'attente qui respecte la limite du service gratuit, avec une nouvelle tentative après une minute).
 */
export async function verifierTout(champs: { cle: string; texte: string }[], progres?: (fait: number, total: number) => void): Promise<Faute[]> {
  const parTexte = new Map<string, string[]>();
  for (const c of champs) if (c.texte.trim()) parTexte.set(c.texte, [...(parTexte.get(c.texte) ?? []), c.cle]);
  const textes = [...parTexte.keys()];
  const paquets: { texte: string; debut: number }[][] = [];
  let cur: { texte: string; debut: number }[] = [], n = 0;
  for (const t of textes) {
    if (n && n + t.length > TAILLE) { paquets.push(cur); cur = []; n = 0; }
    cur.push({ texte: t, debut: n });
    n += t.length + SEP.length;
  }
  if (cur.length) paquets.push(cur);
  const fautes: Faute[] = [];
  for (let i = 0; i < paquets.length; i++) {
    progres?.(i, paquets.length);
    const bloc = paquets[i].map((x) => x.texte).join(SEP);
    let res: Correction[];
    try { res = await verifierTexte(bloc); } catch (e) {
      if (!(e instanceof Error) || !/Trop de vérifications/.test(e.message)) throw e;
      await attendre(61000);
      res = await verifierTexte(bloc);
    }
    for (const c of res) {
      const p = paquets[i].find((x) => c.offset >= x.debut && c.offset + c.length <= x.debut + x.texte.length);
      if (!p) continue;
      fautes.push({ ...c, offset: c.offset - p.debut, cles: parTexte.get(p.texte) ?? [], texte: p.texte });
    }
    if (i < paquets.length - 1) await attendre(PAUSE);
  }
  progres?.(paquets.length, paquets.length);
  return fautes;
}
