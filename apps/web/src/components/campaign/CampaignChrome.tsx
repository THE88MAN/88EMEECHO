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

export function CampaignChrome({ state }: { state: CampaignChromeState }) {
  const pathname = usePathname();
  const [consent, setConsent] = useState<"yes" | "no" | null>(null);

  useEffect(() => {
    setConsent(readConsent());
  }, []);

  if (pathname.startsWith("/admin")) return null;

  const showFloat =
    state.active && state.showFloatingButton && pathname !== "/soutenir";

  return (
    <>
      {showFloat ? (
        <div
          className={`fixed inset-x-0 z-30 border-t border-gold/30 bg-ink px-[4vw] py-2 md:hidden ${
            consent === null ? "bottom-[7.5rem]" : "bottom-0"
          }`}
        >
          <UluleLink href={state.campaignUrl} placement="flottant" className="btn-gold w-full">
            Soutenir le média
          </UluleLink>
        </div>
      ) : null}

      {consent === null ? (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-gold/30 bg-ink px-[4vw] py-4 text-ivory md:bottom-0">
          <div className="mx-auto flex max-w-salle flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <p className="max-w-3xl font-serif text-sm text-ivory/80">
              Pour mesurer les clics vers Ulule et afficher le widget officiel,
              le site a besoin de votre accord. Aucun paiement n’est effectué
              ici.{" "}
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
                  setConsent("yes");
                }}
              >
                Accepter la mesure
              </button>
              <button
                type="button"
                className="btn-ghost"
                onClick={() => {
                  writeConsent("0");
                  setConsent("no");
                }}
              >
                Refuser
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
