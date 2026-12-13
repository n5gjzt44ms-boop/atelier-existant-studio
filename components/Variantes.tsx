'use client';
import type { Desordre } from '@/lib/types';
import { barrer, remettre, type ChampBarrable } from '@/lib/barrer';
import { choixDe, ecarter, garder, type ListeChoix } from '@/lib/choix';
import { useState } from 'react';

/**
 * Fiche « à barrer » : toutes les variantes proposées par le désordre type, chacune avec ✕ (barrer)
 * ou ↺ (remettre). Ce qui n'est pas barré forme le texte de la fiche, juste en dessous.
 */
export function Variantes({ d, k, onChange }: { d: Desordre; k: ChampBarrable; onChange: (d: Desordre) => void }) {
  const props = d.propositions?.[k] ?? [];
  const [ouvert, setOuvert] = useState(true);
  if (props.length < 2) return null;
  const barres = d.barres?.[k] ?? [];
  const bloc = k === 'preconisation';
  return (
    <div className="mt-2 rounded-md border border-pierre-100 bg-ivoire/50">
      <button type="button" className="flex w-full items-center justify-between px-3 py-1.5 text-left text-[12px] text-foret" onClick={() => setOuvert(!ouvert)} aria-expanded={ouvert}>
        <span>✎ {props.length - barres.length} / {props.length} {bloc ? 'préconisations gardées' : 'variantes gardées'} — barrez ce qui ne correspond pas</span>
        <span aria-hidden>{ouvert ? '▴' : '▾'}</span>
      </button>
      {ouvert && (
        <ul className="space-y-1 border-t border-pierre-100 px-3 py-2">
          {props.map((m, i) => {
            const b = barres.includes(m);
            const titre = bloc ? m.split('\n')[0] : m;
            return (
              <li key={i} className="flex items-start gap-2 text-[13px]">
                <button type="button" onClick={() => onChange(b ? remettre(d, k, m) : barrer(d, k, m))}
                  className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded border text-[12px] ${b ? 'border-sauge text-sauge hover:bg-sauge-50' : 'border-terre/50 text-terre hover:bg-terre-50'}`}
                  title={b ? 'Remettre cette variante dans le texte' : 'Barrer : retirer cette variante du texte'} aria-label={b ? 'Remettre' : 'Barrer'}>
                  {b ? '↺' : '✕'}
                </button>
                <span className={`min-w-0 flex-1 whitespace-pre-line ${b ? 'text-charbon/40 line-through' : 'text-charbon/85'}`}>{titre}</span>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

/** Listes de choix « (a / b / c) » du texte : un clic écarte une option ; quand il en reste une, elle s'intègre au texte. */
export function ChoixEtiquettes({ texte, onChange }: { texte: string; onChange: (t: string, suivre?: (morceau: string) => string) => void }) {
  const listes = choixDe(texte);
  if (!listes.length) return null;
  /** Le même choix appliqué aux variantes proposées (pour pouvoir encore les barrer) */
  const suivre = (brut: string, op: (t: string, l: ListeChoix) => string) => (m: string) => {
    const l = choixDe(m).find((x) => x.brut === brut);
    return l ? op(m, l) : m;
  };
  return (
    <div className="mt-2 space-y-1.5">
      {listes.map((l, i) => (
        <div key={`${l.debut}-${i}`} className="flex flex-wrap items-center gap-1.5 text-[12px]">
          <span className="text-charbon/55">Choix à faire :</span>
          {l.options.map((o) => (
            <span key={o} className="inline-flex items-center overflow-hidden rounded-full border border-terre/40 bg-white">
              <button type="button" className="px-2 py-0.5 text-charbon/85 hover:bg-sauge-50" title="Garder seulement ce choix" onClick={() => onChange(garder(texte, l, o), suivre(l.brut, (t, x) => garder(t, x, o)))}>{o}</button>
              <button type="button" className="border-l border-terre/30 px-1.5 py-0.5 text-terre hover:bg-terre-50" title="Écarter ce choix" aria-label={`Écarter « ${o} »`} onClick={() => onChange(ecarter(texte, l, o), suivre(l.brut, (t, x) => ecarter(t, x, o)))}>✕</button>
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

/** Applique un choix au texte d'un champ et aux variantes proposées / barrées de ce champ. */
export function avecChoix(d: Desordre, k: ChampBarrable, t: string, suivre?: (m: string) => string): Desordre {
  if (!suivre) return { ...d, [k]: t };
  const map = (r?: Desordre['propositions']) => (r?.[k] ? { ...r, [k]: r[k]!.map(suivre) } : r);
  return { ...d, [k]: t, propositions: map(d.propositions), barres: map(d.barres) };
}
