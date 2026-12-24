"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import type { CmsArticle, ContentLabel, PublicationStatus, RubricSlug } from "@/lib/cms/types";

const RUBRICS: RubricSlug[] = [
  "actualites",
  "histoire",
  "geopolitique",
  "diasporas",
  "documentaires",
  "archives",
];

export function ArticleEditor({ article }: { article?: CmsArticle }) {
  const router = useRouter();
  const [msg, setMsg] = useState<string | null>(null);
  const [form, setForm] = useState({
    title: article?.title ? article.title.replace(/\s*\((?:démo|demo|placeholder|fictif|fictive)\)/gi, "").trim() : "",
    slug: article?.slug ?? "",
    dek: article?.dek ?? "",
    body: article?.body ?? "",
    rubricSlug: article?.rubricSlug ?? "histoire",
    status: article?.status ?? "BROUILLON",
    contentLabel: article?.contentLabel ?? "hypothese_documentaire",
    authorName: article?.authorName ?? "Rédaction",
    scheduledAt: article?.scheduledAt ?? "",
    youtubeId: article?.youtubeId ?? "",
  });

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/admin/articles", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: article ? "update" : "create",
        article: {
          ...article,
          ...form,
          scheduledAt: form.scheduledAt || null,
          youtubeId: form.youtubeId || null,
        },
      }),
    });
    const data = (await res.json()) as { ok: boolean; message?: string };
    setMsg(data.ok ? "Enregistré." : data.message ?? "Échec.");
    if (data.ok) router.refresh();
  }

  async function remove() {
    if (!article) return;
    const res = await fetch("/api/admin/articles", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "delete", id: article.id }),
    });
    const data = (await res.json()) as { ok: boolean };
    if (data.ok) router.push("/admin/articles");
  }

  return (
    <form onSubmit={onSubmit} className="mt-8 max-w-2xl space-y-3">
      {(
        [
          ["title", "Titre"],
          ["slug", "Slug"],
          ["dek", "Chapô"],
          ["authorName", "Auteur"],
        ] as const
      ).map(([key, label]) => (
        <label key={key} className="block font-sans text-[11px] uppercase tracking-[0.14em] text-ivory/55">
          {label}
          <input
            value={form[key]}
            onChange={(e) => setForm({ ...form, [key]: e.target.value })}
            className="mt-1 w-full border border-ivory/20 bg-ink-soft px-3 py-2 text-ivory"
            required={key === "title" || key === "slug"}
          />
        </label>
      ))}
      <label className="block font-sans text-[11px] uppercase tracking-[0.14em] text-ivory/55">
        Corps
        <textarea
          value={form.body}
          onChange={(e) => setForm({ ...form, body: e.target.value })}
          rows={10}
          className="mt-1 w-full border border-ivory/20 bg-ink-soft px-3 py-2 text-ivory"
        />
      </label>
      <div className="grid gap-3 md:grid-cols-2">
        <label className="block font-sans text-[11px] uppercase tracking-[0.14em] text-ivory/55">
          Rubrique
          <select
            value={form.rubricSlug}
            onChange={(e) =>
              setForm({ ...form, rubricSlug: e.target.value as RubricSlug })
            }
            className="mt-1 w-full border border-ivory/20 bg-ink-soft px-3 py-2 text-ivory"
          >
            {RUBRICS.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
        </label>
        <label className="block font-sans text-[11px] uppercase tracking-[0.14em] text-ivory/55">
          Statut
          <select
            value={form.status}
            onChange={(e) =>
              setForm({ ...form, status: e.target.value as PublicationStatus })
            }
            className="mt-1 w-full border border-ivory/20 bg-ink-soft px-3 py-2 text-ivory"
          >
            {["BROUILLON", "A_VERIFIER", "VALIDE", "PUBLIE", "CORRECTION_NECESSAIRE"].map(
              (s) => (
                <option key={s}>{s}</option>
              ),
            )}
          </select>
        </label>
        <label className="block font-sans text-[11px] uppercase tracking-[0.14em] text-ivory/55">
          Étiquette
          <select
            value={form.contentLabel}
            onChange={(e) =>
              setForm({ ...form, contentLabel: e.target.value as ContentLabel })
            }
            className="mt-1 w-full border border-ivory/20 bg-ink-soft px-3 py-2 text-ivory"
          >
            {[
              "fait_historique_etabli",
              "information_contemporaine_verifiee",
              "interpretation_historique",
              "hypothese_documentaire",
              "analyse_geopolitique",
              "opinion_editoriale",
            ].map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
        <label className="block font-sans text-[11px] uppercase tracking-[0.14em] text-ivory/55">
          Publication programmée
          <input
            type="datetime-local"
            value={form.scheduledAt ? form.scheduledAt.slice(0, 16) : ""}
            onChange={(e) => setForm({ ...form, scheduledAt: e.target.value })}
            className="mt-1 w-full border border-ivory/20 bg-ink-soft px-3 py-2 text-ivory"
          />
        </label>
      </div>
      <label className="block font-sans text-[11px] uppercase tracking-[0.14em] text-ivory/55">
        Identifiant YouTube (uniquement s’il existe déjà)
        <input
          value={form.youtubeId}
          onChange={(e) => setForm({ ...form, youtubeId: e.target.value })}
          className="mt-1 w-full border border-ivory/20 bg-ink-soft px-3 py-2 text-ivory"
        />
      </label>
      <div className="flex flex-wrap gap-3">
        <button type="submit" className="btn-gold">
          Enregistrer
        </button>
        {article ? (
          <>
            <a href={`/admin/articles/${article.id}/preview`} className="btn-ghost">
              Prévisualiser
            </a>
            <button type="button" onClick={remove} className="border border-terra px-4 py-2 font-sans text-[11px] uppercase tracking-[0.14em] text-terra">
              Supprimer
            </button>
          </>
        ) : null}
      </div>
      {msg ? <p className="font-serif text-sm text-ivory/70">{msg}</p> : null}
    </form>
  );
}
