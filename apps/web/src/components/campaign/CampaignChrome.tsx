"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { UluleLink } from "@/components/campaign/UluleLink";
import { MEASURE_COOKIE } from "@/lib/campaign/consent";

export type CampaignChromeState = {
  campaignUrl: string;
  active: boolean;
  showFloatingButton: boolean;
};

type ConsentState = "pending" | "yes" | "no" | null;

function readConsent(): "yes" | "no" | null {
  const match = document.cookie
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${MEASURE_COOKIE}=`));
  if (!match) return null;
  return match.endsWith("=1") ? "yes" : "no";
}

function writeConsent(value: "1" | "0") {
  document.cookie = `${MEASURE_COOKIE}=${value}; Path=/; Max-Age=15552000; SameSite=Lax`;
  window.dispatchEvent(new Event("echo-measure-change"));
}

function ConsentBanner({
  onChoice,
}: {
  onChoice: (value: "yes" | "no") => void;
}) {
  return (
    <div className="border-t border-gold/30 bg-ink px-[4vw] py-4 text-ivory">
      <div className="mx-auto flex max-w-salle flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <p className="max-w-3xl font-serif text-sm text-ivory/80">
          Pour mesurer les clics vers Ulule et afficher le widget officiel, le
          site a besoin de votre accord. Aucun paiement n’est effectué ici.{" "}
          <Link href="/confidentialite" className="text-gold underline">
            Confidentialité
          </Link>
        </p>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            className="btn-gold"
            onClick={() => {
              writeConsent("1");
              onChoice("yes");
            }}
          >
            Accepter la mesure
          </button>
          <button
            type="button"
            className="btn-ghost"
            onClick={() => {
              writeConsent("0");
              onChoice("no");
            }}
          >
            Refuser
          </button>
        </div>
      </div>
    </div>
  );
}

export function CampaignChrome({ state }: { state: CampaignChromeState }) {
  const pathname = usePathname();
  const [consent, setConsent] = useState<ConsentState>("pending");

  useEffect(() => {
    setConsent(readConsent());
  }, []);

  if (pathname.startsWith("/admin") || consent === "pending") return null;

  const showFloat =
    state.active && state.showFloatingButton && pathname !== "/soutenir";
  const consentOpen = consent === null;

  if (!showFloat && !consentOpen) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40">
      {showFloat ? (
        <div className="border-t border-gold/30 bg-ink px-[4vw] py-2 md:hidden">
          <UluleLink href={state.campaignUrl} placement="flottant" className="btn-gold w-full">
            Soutenir le média
          </UluleLink>
        </div>
      ) : null}
      {consentOpen ? <ConsentBanner onChoice={setConsent} /> : null}
    </div>
  );
}
