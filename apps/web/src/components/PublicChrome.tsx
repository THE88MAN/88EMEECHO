"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { CampaignChrome, type CampaignChromeState } from "@/components/campaign/CampaignChrome";

export function PublicChrome({
  header,
  footer,
  campaign,
  children,
}: {
  header: ReactNode;
  footer: ReactNode;
  campaign: CampaignChromeState;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const admin = pathname.startsWith("/admin");

  if (admin) {
    return <>{children}</>;
  }

  return (
    <>
      {header}
      <main>{children}</main>
      <div className="bg-ink pb-[var(--campaign-chrome-height,0px)]">{footer}</div>
      <CampaignChrome state={campaign} />
    </>
  );
}
