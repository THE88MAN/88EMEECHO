"use client";

import { useState, useTransition } from "react";
import type { InquiryKind } from "@/lib/inquiries/store";

export function InquiryForm({
  kind,
  submitLabel,
}: {
  kind: InquiryKind;
  submitLabel: string;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [msg, setMsg] = useState<string | null>(null);
  const [ok, setOk] = useState<boolean | null>(null);
  const [pending, start] = useTransition();

  return (
    <form
      className="mt-4 max-w-lg space-y-3"
      onSubmit={(e) => {
        e.preventDefault();
        start(async () => {
          const res = await fetch("/api/inquiries", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ kind, name, email, message }),
          });
          const data = (await res.json()) as { ok: boolean; message: string };
          setOk(data.ok);
          setMsg(data.message);
          if (data.ok) {
            setName("");
            setEmail("");
            setMessage("");
          }
        });
      }}
    >
      <input
        required
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Nom"
        className="w-full border border-ivory/20 bg-ink px-3 py-2 font-serif text-sm text-ivory outline-none focus:border-gold"
      />
      <input
        required
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="E-mail"
        className="w-full border border-ivory/20 bg-ink px-3 py-2 font-serif text-sm text-ivory outline-none focus:border-gold"
      />
      <textarea
        required
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Votre message"
        rows={4}
        className="w-full border border-ivory/20 bg-ink px-3 py-2 font-serif text-sm text-ivory outline-none focus:border-gold"
      />
      <button type="submit" disabled={pending} className="btn-gold disabled:opacity-50">
        {pending ? "Enregistrement…" : submitLabel}
      </button>
      {msg ? (
        <p className={`font-serif text-xs ${ok ? "text-ivory/70" : "text-terra"}`}>
          {msg}
        </p>
      ) : null}
    </form>
  );
}
