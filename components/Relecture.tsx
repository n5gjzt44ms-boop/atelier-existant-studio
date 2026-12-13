'use client';
import { useMemo, useState } from 'react';
import type { Dossier } from '@/lib/types';
import { CATEGORIES, ecrireTexte, lireTexte, relecture, textesDuDossier, type Categorie, type Point } from '@/lib/relecture';
import { verifierTout, type Faute } from '@/lib/orthographe';
import { SectionTitle } from './ui';

/**
 * Relecture avant envoi : une liste unique de ce qui reste à faire, chaque ligne ouvre l'endroit concerné.
 * Les incohérences sont seulement signalées : c'est l'utilisatrice qui décide.
 */
export default function StepRelecture({ dossier, update, aller }: { dossier: Dossier; update: (d: Dossier) => void; aller: (c: Point['cible']) => void }) {
  const points = useMemo(() => relecture(dossier), [dossier]);
  const [ignores, setIgnores] = useState<string[]>([]);
  const visibles = points.filter((p) => !ignores.includes(p.id));
  const parCat = (Object.keys(CATEGORIES) as Categorie[]).map((c) => [c, visibles.filter((p) => p.categorie === c)] as const).filter(([, l]) => l.length);

  return (
    <div className="space-y-8">
      <SectionTitle eyebrow="Avant d’exporter le PDF" title="Relecture avant envoi" />
      <p className="-mt-5 rounded-md bg-sauge-50 p-3 text-[14px] text-charbon/75">
        Tout ce qui reste à compléter ou à vérifier, en une seule liste. Cliquez sur une ligne pour ouvrir l’endroit concerné.
        Les incohérences sont seulement signalées : rien n’est modifié sans votre accord, et les priorités ne changent jamais toutes seules.
      </p>

      {!visibles.length && <p className="card p-5 text-[15px] text-foret">✓ Rien à signaler : le dossier est prêt à être relu une dernière fois dans l’aperçu.</p>}

      {parCat.map(([c, l]) => (
        <section key={c} className="card p-5">
          <p className="mb-3 font-serif text-xl font-semibold text-foret">{CATEGORIES[c]} <span className="text-[14px] font-normal text-charbon/50">({l.length})</span></p>
          <ul className="divide-y divide-pierre-100">
            {l.map((p) => (
              <li key={p.id} className="flex flex-wrap items-start gap-2 py-2 text-[14px]">
                <button type="button" className="min-w-0 flex-1 text-left text-charbon/85 hover:text-foret hover:underline" onClick={() => aller(p.cible)}>{p.texte}</button>
                {p.action && <button type="button" className="btn-ghost min-h-[32px] px-2 text-[12px]" onClick={() => update(p.action!.appliquer(dossier))}>{p.action.libelle}</button>}
                {(c === 'incoherences' || c === 'noms') && <button type="button" className="btn-quiet min-h-[32px] px-2 text-[12px]" onClick={() => setIgnores([...ignores, p.id])} title="Ne plus afficher (jusqu’à la prochaine ouverture)">C’est voulu</button>}
              </li>
            ))}
          </ul>
        </section>
      ))}

      <Orthographe dossier={dossier} update={update} aller={aller} />
    </div>
  );
}

function Orthographe({ dossier, update, aller }: { dossier: Dossier; update: (d: Dossier) => void; aller: (c: Point['cible']) => void }) {
  const [etat, setEtat] = useState<{ busy: boolean; progres?: string; err?: string; fautes?: Faute[] }>({ busy: false });
  const champs = useMemo(() => textesDuDossier(dossier), [dossier]);
  const libelle = (cle: string) => champs.find((c) => c.cle === cle);

  const lancer = async () => {
    setEtat({ busy: true, progres: 'Préparation…' });
    try {
      const fautes = await verifierTout(champs, (f, t) => setEtat((e) => ({ ...e, progres: t > 1 ? `Vérification ${Math.min(f + 1, t)} / ${t}…` : 'Vérification…' })));
      setEtat({ busy: false, fautes });
    } catch (e) {
      setEtat({ busy: false, err: e instanceof Error ? e.message : 'Le correcteur ne répond pas.' });
    }
  };

  /** Corrige la faute dans tous les champs qui ont ce texte (fiches synchronisées) ; décale les fautes suivantes. */
  const corriger = (f: Faute, s: string) => {
    let d = dossier;
    let nouveau = f.texte;
    for (const cle of f.cles) {
      const t = lireTexte(d, cle);
      const i = t.slice(f.offset, f.offset + f.length) === f.extrait ? f.offset : t.indexOf(f.extrait);
      if (i < 0) continue;
      const n = t.slice(0, i) + s + t.slice(i + f.length);
      if (t === f.texte) nouveau = n;
      d = ecrireTexte(d, cle, n);
    }
    update(d);
    const delta = s.length - f.length;
    setEtat((e) => ({ ...e, fautes: (e.fautes ?? []).filter((x) => x !== f).map((x) => (x.texte === f.texte ? { ...x, texte: nouveau, offset: x.offset > f.offset ? x.offset + delta : x.offset } : x)) }));
  };
  const ignorer = (f: Faute) => setEtat((e) => ({ ...e, fautes: (e.fautes ?? []).filter((x) => x !== f) }));

  return (
    <section className="card p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-serif text-xl font-semibold text-foret">Orthographe de tout le dossier</p>
          <p className="text-[13px] text-charbon/60">Correcteur gratuit LanguageTool. Les textes identiques ne sont vérifiés qu’une fois ; la vérification peut prendre une minute.</p>
        </div>
        <button type="button" className="btn-primary" disabled={etat.busy} onClick={lancer}>{etat.busy ? etat.progres : 'Vérifier l’orthographe de tout le dossier'}</button>
      </div>
      {etat.err && <p className="mt-3 rounded-md bg-terre-50 px-3 py-2 text-[13px] text-terre">{etat.err}</p>}
      {etat.fautes && !etat.fautes.length && <p className="mt-3 text-[14px] text-foret">✓ Aucune faute détectée.</p>}
      {etat.fautes && etat.fautes.length > 0 && (
        <ul className="mt-4 divide-y divide-pierre-100">
          {etat.fautes.map((f, i) => {
            const c = libelle(f.cles[0]);
            const avant = f.texte.slice(Math.max(0, f.offset - 40), f.offset), apres = f.texte.slice(f.offset + f.length, f.offset + f.length + 40);
            return (
              <li key={`${f.cles[0]}-${f.offset}-${i}`} className="py-2.5 text-[13px]">
                <button type="button" className="text-[12px] text-sauge hover:underline" onClick={() => c && aller(c.cible)}>{c?.libelle ?? ''}{f.cles.length > 1 ? ` (+ ${f.cles.length - 1} fiche${f.cles.length > 2 ? 's' : ''} identique${f.cles.length > 2 ? 's' : ''})` : ''}</button>
                <p className="mt-0.5 text-charbon/80">…{avant}<mark className="rounded bg-terre-50 px-0.5 text-terre">{f.extrait}</mark>{apres}…</p>
                <p className="text-charbon/55">{f.message}</p>
                <div className="mt-1 flex flex-wrap gap-1.5">
                  {f.suggestions.map((s) => <button key={s} type="button" className="rounded border border-sauge/60 px-2 py-0.5 text-foret hover:bg-sauge hover:text-white" onClick={() => corriger(f, s)}>{s || '(supprimer)'}</button>)}
                  <button type="button" className="btn-quiet min-h-0 px-2 py-0.5 text-[12px]" onClick={() => ignorer(f)}>Ignorer</button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
