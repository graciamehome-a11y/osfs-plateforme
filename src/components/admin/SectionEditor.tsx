"use client";

import { useId, useState, useTransition } from "react";
import type { Field, Item, ListDef, SectionData, SectionDef } from "@/lib/content/schema";

type Save = (sectionId: string, json: string) => Promise<{ ok: boolean; message: string }>;

const emptyValue = (f: Field): unknown =>
  f.type === "i18n" || f.type === "i18n-long" ? { fr: "", en: "" } : f.type === "bool" ? false : f.type === "select" ? (f.options?.[0]?.value ?? "") : "";

const newItem = (l: ListDef): Item => {
  const it: Item = { id: crypto.randomUUID() };
  for (const f of l.fields) it[f.key] = emptyValue(f);
  return it;
};

function FieldInput({ f, value, onChange }: { f: Field; value: unknown; onChange: (v: unknown) => void }) {
  const id = useId();
  const label = (
    <span className="block text-sm font-medium text-encre">
      {f.label}
      {f.help && <span className="block text-xs font-normal text-gris">{f.help}</span>}
    </span>
  );

  if (f.type === "i18n" || f.type === "i18n-long") {
    const v = (value ?? { fr: "", en: "" }) as { fr: string; en: string };
    const long = f.type === "i18n-long";
    return (
      <fieldset className="space-y-1.5">
        <legend>{label}</legend>
        <div className="grid gap-2 md:grid-cols-2">
          {(["fr", "en"] as const).map((l) => (
            <label key={l} className="block">
              <span className="text-[11px] uppercase tracking-wider text-gris">{l === "fr" ? "Français" : "English"}</span>
              {long ? (
                <textarea rows={5} className="champ" value={v[l] ?? ""} onChange={(e) => onChange({ ...v, [l]: e.target.value })} />
              ) : (
                <input className="champ" value={v[l] ?? ""} onChange={(e) => onChange({ ...v, [l]: e.target.value })} />
              )}
            </label>
          ))}
        </div>
        {long && <p className="text-xs text-gris">Une ligne vide sépare deux paragraphes.</p>}
      </fieldset>
    );
  }

  if (f.type === "bool") {
    return (
      <label className="flex items-start gap-2 text-sm">
        <input type="checkbox" className="mt-1" checked={value === true} onChange={(e) => onChange(e.target.checked)} />
        {label}
      </label>
    );
  }

  if (f.type === "select") {
    return (
      <label htmlFor={id} className="block space-y-1">
        {label}
        <select id={id} className="champ" value={String(value ?? "")} onChange={(e) => onChange(e.target.value)}>
          {f.options?.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </label>
    );
  }

  const type = f.type === "url" ? "url" : f.type === "email" ? "email" : f.type === "date" ? "date" : f.type === "number" ? "number" : "text";
  return (
    <label htmlFor={id} className="block space-y-1">
      {label}
      <input id={id} type={type} className="champ" value={String(value ?? "")} onChange={(e) => onChange(e.target.value)} />
    </label>
  );
}

function itemTitle(l: ListDef, it: Item, i: number) {
  const v = it[l.titleKey];
  const t = typeof v === "object" && v ? (v as { fr?: string }).fr : typeof v === "string" ? v : "";
  return t?.trim() || `${l.item} ${i + 1}`;
}

export default function SectionEditor({ def, initial, save }: { def: SectionDef; initial: SectionData; save: Save }) {
  const [data, setData] = useState<SectionData>(() => {
    const d: SectionData = { ...initial };
    for (const f of def.fields) if (d[f.key] === undefined) d[f.key] = emptyValue(f);
    for (const l of def.lists) if (!Array.isArray(d[l.key])) d[l.key] = [];
    return d;
  });
  const [msg, setMsg] = useState<{ ok: boolean; message: string } | null>(null);
  const [dirty, setDirty] = useState(false);
  const [pending, start] = useTransition();

  const set = (key: string, v: unknown) => {
    setData((d) => ({ ...d, [key]: v }));
    setDirty(true);
    setMsg(null);
  };
  const items = (l: ListDef) => data[l.key] as Item[];
  const setItems = (l: ListDef, next: Item[]) => set(l.key, next);

  const move = (l: ListDef, i: number, delta: number) => {
    const arr = [...items(l)];
    const j = i + delta;
    if (j < 0 || j >= arr.length) return;
    [arr[i], arr[j]] = [arr[j], arr[i]];
    setItems(l, arr);
  };

  return (
    <form
      className="space-y-10"
      onSubmit={(e) => {
        e.preventDefault();
        start(async () => {
          const r = await save(def.id, JSON.stringify(data));
          setMsg(r);
          if (r.ok) setDirty(false);
        });
      }}
    >
      {def.fields.length > 0 && (
        <div className="space-y-6">
          {def.fields.map((f) => (
            <FieldInput key={f.key} f={f} value={data[f.key]} onChange={(v) => set(f.key, v)} />
          ))}
        </div>
      )}

      {def.lists.map((l) => (
        <section key={l.key} className="space-y-3">
          <h2 className="text-2xl text-bordeaux">{l.label}</h2>
          <ul className="space-y-2">
            {items(l).map((it, i) => (
              <li key={it.id}>
                <details className="rounded-md border border-trait bg-white">
                  <summary className="cursor-pointer px-4 py-3 text-sm font-semibold">{itemTitle(l, it, i)}</summary>
                  <div className="space-y-5 border-t border-trait px-4 py-4">
                    {l.fields.map((f) => (
                      <FieldInput
                        key={f.key}
                        f={f}
                        value={it[f.key]}
                        onChange={(v) => setItems(l, items(l).map((x) => (x.id === it.id ? { ...x, [f.key]: v } : x)))}
                      />
                    ))}
                    <div className="flex flex-wrap gap-2 text-sm">
                      <button type="button" onClick={() => move(l, i, -1)} className="rounded border border-trait px-3 py-1">↑ Monter</button>
                      <button type="button" onClick={() => move(l, i, 1)} className="rounded border border-trait px-3 py-1">↓ Descendre</button>
                      <button
                        type="button"
                        onClick={() => setItems(l, items(l).filter((x) => x.id !== it.id))}
                        className="rounded border border-red-200 px-3 py-1 text-red-700"
                      >
                        Retirer
                      </button>
                    </div>
                  </div>
                </details>
              </li>
            ))}
          </ul>
          <button type="button" onClick={() => setItems(l, [...items(l), newItem(l)])} className="rounded-md border border-bordeaux px-4 py-2 text-sm font-semibold text-bordeaux">
            + Ajouter : {l.item}
          </button>
        </section>
      ))}

      <div className="sticky bottom-0 -mx-4 flex flex-wrap items-center gap-4 border-t border-trait bg-white px-4 py-4">
        <button disabled={pending} className="rounded-md bg-bordeaux px-6 py-3 font-semibold text-white disabled:opacity-60">
          {pending ? "Enregistrement…" : "Enregistrer"}
        </button>
        {dirty && !msg && <span className="text-sm text-gris">Modifications non enregistrées.</span>}
        {msg && (
          <span role="status" className={`text-sm ${msg.ok ? "text-green-800" : "text-red-700"}`}>
            {msg.message}
          </span>
        )}
      </div>
    </form>
  );
}
