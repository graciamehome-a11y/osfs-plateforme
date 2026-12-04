"use client";

import { useState } from "react";

export type Field = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "date" | "number" | "select" | "textarea" | "checkbox";
  options?: { value: string; label: string }[];
  required?: boolean;
};

export default function DemandeForm({
  type,
  fields,
  labels,
}: {
  type: "cantine" | "marathon" | "don" | "contact";
  fields: Field[];
  labels: { send: string; consent: string; thanks: string; error: string };
}) {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    const data = Object.fromEntries(new FormData(e.currentTarget));
    try {
      const res = await fetch("/api/demande", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, type, lang: document.documentElement.lang, consent: data.consent === "on" }),
      });
      const j = await res.json().catch(() => ({}));
      if (res.ok && j.ok) return setState("done");
      setMessage(typeof j.message === "string" ? j.message : "");
      setState("error");
    } catch {
      setState("error");
    }
  }

  if (state === "done") {
    return (
      <p role="status" className="rounded-md bg-or-soft border border-or px-4 py-4">
        {labels.thanks}
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
      {fields.map((f) =>
        f.type === "checkbox" ? (
          <label key={f.name} className="sm:col-span-2 flex gap-2 text-sm items-start">
            <input type="checkbox" name={f.name} required={f.required} className="mt-1" />
            <span>{f.label}</span>
          </label>
        ) : (
        <label
          key={f.name}
          className={`text-sm font-medium ${f.type === "textarea" ? "sm:col-span-2" : ""}`}
        >
          {f.label}
          {f.required && <span className="text-bordeaux"> *</span>}
          {f.type === "select" ? (
            <select name={f.name} required={f.required} className="champ mt-1" defaultValue="">
              <option value="" disabled />
              {f.options?.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          ) : f.type === "textarea" ? (
            <textarea name={f.name} required={f.required} rows={4} className="champ mt-1" />
          ) : (
            <input
              name={f.name}
              type={f.type ?? "text"}
              required={f.required}
              className="champ mt-1"
            />
          )}
        </label>
        ),
      )}
      <label className="sm:col-span-2 flex gap-2 text-sm items-start">
        <input type="checkbox" name="consent" required className="mt-1" />
        <span>{labels.consent}</span>
      </label>
      <div className="sm:col-span-2">
        <button
          disabled={state === "sending"}
          className="rounded-md bg-bordeaux px-6 py-3 font-semibold text-white hover:bg-bordeaux-deep disabled:opacity-60"
        >
          {labels.send}
        </button>
        {state === "error" && (
          <p role="alert" className="mt-3 text-sm text-red-700">
            {message || labels.error}
          </p>
        )}
      </div>
    </form>
  );
}
