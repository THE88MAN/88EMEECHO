"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { UluleLink } from "@/components/campaign/UluleLink";
import { MEASURE_COOKIE } from "@/lib/campaign/consent";

const CHROME_HEIGHT_VAR = "--campaign-chrome-height";

function readChromeHeight() {
  const raw = getComputedStyle(document.documentElement)
    .getPropertyValue(CHROME_HEIGHT_VAR)
    .trim();
  const value = Number.parseFloat(raw);
  return Number.isFinite(value) ? value : 0;
}

function scrollInstantly(top: number) {
  // html uses scroll-behavior: smooth. Programmatic footer clearance must
  // land immediately, otherwise the bottom pin is cleared mid-animation.
  window.scrollTo({ top, left: 0, behavior: "instant" });
}

function scrollByInstantly(delta: number) {
  window.scrollBy({ top: delta, left: 0, behavior: "instant" });
}

function revealFooterIfCovered(chromeHeight: number) {
  if (chromeHeight <= 0) return;
  const footer = document.querySelector("footer");
  if (!footer) return;
  const rect = footer.getBoundingClientRect();
  const chromeTop = window.innerHeight - chromeHeight;
  const footerInReach =
    rect.top < window.innerHeight &&
    rect.bottom > 0 &&
    rect.bottom <= window.innerHeight + chromeHeight;
  if (!footerInReach) return;
  const overlap = rect.bottom - chromeTop;
  if (overlap > 1) scrollByInstantly(overlap);
}

function distanceFromBottom() {
  const root = document.documentElement;
  return root.scrollHeight - window.scrollY - window.innerHeight;
}

function pageCanScroll() {
  return document.documentElement.scrollHeight - window.innerHeight > 8;
}

function isPinnedToBottom() {
  // A small auto-scroll that only clears the footer can leave the top of the
  // page on screen. That is not a reader who has gone to the bottom.
  const movedDown = window.scrollY > Math.min(160, window.innerHeight * 0.35);
  return pageCanScroll() && distanceFromBottom() <= 8 && movedDown;
}

function setChromeHeight(px: number, keepAtBottom = false) {
  const next = Math.max(0, px);
  const previous = readChromeHeight();
  document.documentElement.style.setProperty(CHROME_HEIGHT_VAR, `${next}px`);
  if (keepAtBottom && next > 0) {
    scrollInstantly(document.documentElement.scrollHeight);
    return;
  }
  if (next > previous) revealFooterIfCovered(next);
}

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
  const chromeRef = useRef<HTMLDivElement>(null);
  const pinnedToBottom = useRef(false);
  const [consent, setConsent] = useState<ConsentState>("pending");

  useEffect(() => {
    setConsent(readConsent());
  }, []);

  useEffect(() => {
    const syncPinned = () => {
      pinnedToBottom.current = isPinnedToBottom();
    };
    syncPinned();
    window.addEventListener("scroll", syncPinned, { passive: true });
    return () => window.removeEventListener("scroll", syncPinned);
  }, [pathname]);

  const showFloat =
    state.active &&
    state.showFloatingButton &&
    pathname !== "/soutenir" &&
    !pathname.startsWith("/admin");
  const consentOpen = consent === null;
  const visible =
    !pathname.startsWith("/admin") &&
    consent !== "pending" &&
    (showFloat || consentOpen);

  useEffect(() => {
    if (!visible) {
      setChromeHeight(0);
      return;
    }
    const node = chromeRef.current;
    if (!node) {
      setChromeHeight(0);
      return;
    }
    const update = () => {
      const keepAtBottom = pinnedToBottom.current;
      setChromeHeight(Math.ceil(node.getBoundingClientRect().height), keepAtBottom);
      pinnedToBottom.current = keepAtBottom
        ? pageCanScroll() && distanceFromBottom() <= 8
        : isPinnedToBottom();
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(node);
    window.addEventListener("resize", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", update);
    };
  }, [visible, showFloat, consentOpen]);

  useEffect(() => {
    return () => setChromeHeight(0);
  }, []);

  if (!visible) return null;

  return (
    <div ref={chromeRef} className="fixed inset-x-0 bottom-0 z-40">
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
