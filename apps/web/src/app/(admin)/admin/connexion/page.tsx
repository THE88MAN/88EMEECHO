"use client";

import { FormEvent, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { safeAdminNext } from "@/lib/admin/next-path";

function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState<string | null>(null);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    const data = (await res.json()) as { ok: boolean; message?: string };
    if (!data.ok) {
      setMsg(data.message ?? "Connexion refusée.");
      return;
    }
    router.push(safeAdminNext(params.get("next")));
    router.refresh();
  }

  return (
    <div className="mx-auto max-w-md px-[4vw] py-16">
      <h1 className="font-display text-3xl text-ivory">Connexion</h1>
      <p className="mt-3 font-serif text-sm text-ivory/65">
        Interface réservée aux utilisateurs autorisés. Aucun identifiant n’est
        affiché.
      </p>
      <form onSubmit={onSubmit} className="mt-8 space-y-3">
        <label className="block font-sans text-[11px] uppercase tracking-[0.14em] text-ivory/55">
          Mot de passe
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-1 w-full border border-ivory/20 bg-ink-soft px-3 py-2 text-ivory outline-none focus:border-gold"
            required
          />
        </label>
        <button type="submit" className="btn-gold">
          Entrer
        </button>
        {msg ? <p className="font-serif text-sm text-terra">{msg}</p> : null}
      </form>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  );
}
