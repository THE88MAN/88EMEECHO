"use client";

import { useEffect, useState } from "react";
import { MEASURE_COOKIE } from "@/lib/campaign/consent";

function consentGranted(): boolean {
  return document.cookie.split(";").some((part) => part.trim() === `${MEASURE_COOKIE}=1`);
}

export function UluleWidget({ src, campaignUrl }: { src: string; campaignUrl: string }) {
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    const sync = () => setAllowed(consentGranted());
    sync();
    window.addEventListener("echo-measure-change", sync);
    return () => window.removeEventListener("echo-measure-change", sync);
  }, []);

  if (!allowed) {
    return (
      <div className="border border-ink/15 bg-[#f7f0e2] p-5">
        <p className="font-serif text-sm text-ink/75">
          Le widget officiel Ulule affiche l’avancement de la collecte. Il se
          charge après votre accord, car la page Ulule peut déposer ses propres
          traceurs. Les chiffres restent consultables sur la campagne.
        </p>
        <a href={campaignUrl} className="btn-ink mt-4 inline-flex" rel="noreferrer">
          Voir les chiffres sur Ulule
        </a>
      </div>
    );
  }

  return (
    <iframe
      title="Widget officiel de la campagne Ulule"
      src={src}
      className="h-[540px] w-full max-w-[340px] border border-ink/15 bg-white"
      loading="lazy"
      referrerPolicy="strict-origin-when-cross-origin"
    />
  );
}
