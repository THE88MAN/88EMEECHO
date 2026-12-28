"use client";

import { FormEvent, useEffect, useState } from "react";
import type { CampaignSettings } from "@/lib/campaign/settings";

const fieldClass =
  "mt-1 w-full border border-ivory/20 bg-ink-soft px-3 py-2 font-serif text-sm text-ivory outline-none";

export function CampaignEditor() {
  const [settings, setSettings] = useState<CampaignSettings | null>(null);
  const [clicks, setClicks] = useState<{ total: number; byPlacement: Record<string, number> } | null>(
    null,
  );
  const [message, setMessage] = useState("");
  const [faqText, setFaqText] = useState("");

  useEffect(() => {
    void fetch("/api/admin/campagne")
      .then((response) => response.json())
      .then((payload: { settings?: CampaignSettings; clicks?: { total: number; byPlacement: Record<string, number> } }) => {
        if (!payload.settings) return;
        setSettings(payload.settings);
        setClicks(payload.clicks ?? null);
        setFaqText(
          payload.settings.faq.map((item) => `${item.question}\n${item.answer}`).join("\n\n"),
        );
      });
  }, []);

  if (!settings) {
    return <p className="font-serif text-ivory/70">Chargement de la campagne…</p>;
  }

  function update<K extends keyof CampaignSettings>(key: K, value: CampaignSettings[K]) {
    setSettings((current) => (current ? { ...current, [key]: value } : current));
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (!settings) return;
    const faq = faqText
      .split(/\n\s*\n/)
      .map((block) => {
        const [question, ...rest] = block.split("\n");
        return { question: question?.trim() ?? "", answer: rest.join(" ").trim() };
      })
      .filter((item) => item.question && item.answer);
    const response = await fetch("/api/admin/campagne", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...settings, faq }),
    });
    const payload = (await response.json()) as { ok?: boolean; message?: string; settings?: CampaignSettings };
    if (!response.ok || !payload.settings) {
      setMessage(payload.message ?? "La campagne n’a pas été enregistrée.");
      return;
    }
    setSettings(payload.settings);
    setMessage("Campagne enregistrée.");
  }

  return (
    <form onSubmit={onSubmit} className="mt-8 space-y-5">
      <label className="block font-sans text-xs uppercase tracking-[0.14em] text-ivory/60">
        Lien Ulule
        <input
          className={fieldClass}
          value={settings.campaignUrl}
          onChange={(event) => update("campaignUrl", event.target.value)}
        />
      </label>
      <label className="block font-sans text-xs uppercase tracking-[0.14em] text-ivory/60">
        Titre de la campagne
        <input className={fieldClass} value={settings.title} onChange={(event) => update("title", event.target.value)} />
      </label>
      <label className="block font-sans text-xs uppercase tracking-[0.14em] text-ivory/60">
        Titre de la bannière
        <input className={fieldClass} value={settings.bannerTitle} onChange={(event) => update("bannerTitle", event.target.value)} />
      </label>
      <label className="block font-sans text-xs uppercase tracking-[0.14em] text-ivory/60">
        Sous-titre
        <textarea className={fieldClass} rows={3} value={settings.bannerSubtitle} onChange={(event) => update("bannerSubtitle", event.target.value)} />
      </label>
      {(
        [
          ["founderText", "Présentation du fondateur"],
          ["historyText", "Histoire depuis avril 2025"],
          ["missionText", "Mission éditoriale"],
          ["reasonsText", "Raisons de la campagne"],
          ["needsText", "Besoins financiers"],
          ["goalsText", "Objectifs de développement"],
          ["supportText", "Texte de fin d’article"],
          ["thanksTitle", "Titre de remerciement"],
          ["thanksBody", "Message de remerciement"],
          ["bilanText", "Bilan"],
        ] as const
      ).map(([key, label]) => (
        <label key={key} className="block font-sans text-xs uppercase tracking-[0.14em] text-ivory/60">
          {label}
          <textarea
            className={fieldClass}
            rows={4}
            value={settings[key]}
            onChange={(event) => update(key, event.target.value)}
          />
        </label>
      ))}
      <label className="block font-sans text-xs uppercase tracking-[0.14em] text-ivory/60">
        FAQ — une question, puis la réponse, séparées par une ligne vide
        <textarea className={fieldClass} rows={10} value={faqText} onChange={(event) => setFaqText(event.target.value)} />
      </label>
      <label className="block font-sans text-xs uppercase tracking-[0.14em] text-ivory/60">
        Couverture
        <input className={fieldClass} value={settings.coverSrc} onChange={(event) => update("coverSrc", event.target.value)} />
      </label>
      <label className="block font-sans text-xs uppercase tracking-[0.14em] text-ivory/60">
        Vidéo YouTube
        <input className={fieldClass} value={settings.videoUrl} onChange={(event) => update("videoUrl", event.target.value)} />
      </label>
      <label className="block font-sans text-xs uppercase tracking-[0.14em] text-ivory/60">
        Objectif financier en euros, laisser vide si non vérifié
        <input
          className={fieldClass}
          inputMode="numeric"
          value={settings.financialGoal ?? ""}
          onChange={(event) =>
            update("financialGoal", event.target.value ? Number(event.target.value) : null)
          }
        />
      </label>
      <label className="flex items-center gap-2 font-serif text-sm text-ivory/80">
        <input
          type="checkbox"
          checked={settings.showHomeBanner}
          onChange={(event) => update("showHomeBanner", event.target.checked)}
        />
        Afficher la bannière d’accueil
      </label>
      <label className="flex items-center gap-2 font-serif text-sm text-ivory/80">
        <input
          type="checkbox"
          checked={settings.showSupportBoxes}
          onChange={(event) => update("showSupportBoxes", event.target.checked)}
        />
        Afficher les encarts de fin d’article et de documentaire
      </label>
      <label className="flex items-center gap-2 font-serif text-sm text-ivory/80">
        <input
          type="checkbox"
          checked={settings.showFloatingButton}
          onChange={(event) => update("showFloatingButton", event.target.checked)}
        />
        Afficher le bouton de soutien sur mobile
      </label>
      <label className="block font-sans text-xs uppercase tracking-[0.14em] text-ivory/60">
        Statut
        <select
          className={fieldClass}
          value={settings.status}
          onChange={(event) => update("status", event.target.value === "ended" ? "ended" : "active")}
        >
          <option value="active">Campagne active</option>
          <option value="ended">Campagne terminée</option>
        </select>
      </label>
      <button type="submit" className="btn-gold">
        Enregistrer la campagne
      </button>
      {message ? <p className="font-serif text-sm text-gold">{message}</p> : null}
      {clicks ? (
        <p className="font-serif text-sm text-ivory/70">
          Clics mesurés vers Ulule, après accord : {clicks.total}
        </p>
      ) : null}
    </form>
  );
}
