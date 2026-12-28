"use client";

import type { ReactNode } from "react";
import { MEASURE_COOKIE } from "@/lib/campaign/consent";

function measurementAllowed(): boolean {
  if (typeof document === "undefined") return false;
  return document.cookie.split(";").some((part) => part.trim() === `${MEASURE_COOKIE}=1`);
}

export function UluleLink({
  href,
  placement,
  className,
  children,
}: {
  href: string;
  placement: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      className={className}
      rel="noreferrer"
      onClick={() => {
        if (!measurementAllowed()) return;
        const body = JSON.stringify({ placement });
        const beaconSent =
          typeof navigator.sendBeacon === "function" &&
          navigator.sendBeacon("/api/ulule-click", new Blob([body], { type: "application/json" }));
        if (beaconSent) return;
        void fetch("/api/ulule-click", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body,
          keepalive: true,
        });
      }}
    >
      {children}
    </a>
  );
}
