import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-ink text-ivory">
      <div className="border-b border-white/10 px-[4vw] py-4">
        <p className="font-sans text-[11px] uppercase tracking-[0.2em] text-gold">
          Administration privée
        </p>
      </div>
      {children}
    </div>
  );
}
