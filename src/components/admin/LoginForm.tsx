"use client";

import { useActionState } from "react";
import { login } from "@/app/[lang]/admin/actions";

export default function LoginForm({ lang }: { lang: string }) {
  const [state, action, pending] = useActionState(login, null);
  return (
    <form action={action} className="max-w-sm space-y-4">
      <input type="hidden" name="lang" value={lang} />
      <label className="block space-y-1 text-sm font-medium">
        Mot de passe
        <input type="password" name="password" required autoComplete="current-password" className="champ" />
      </label>
      <button disabled={pending} className="rounded-md bg-bordeaux px-6 py-3 font-semibold text-white disabled:opacity-60">
        Se connecter
      </button>
      {state?.error && (
        <p role="alert" className="text-sm text-red-700">
          {state.error}
        </p>
      )}
    </form>
  );
}
