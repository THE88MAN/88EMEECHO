import type { Metadata } from "next";
import localFont from "next/font/local";
import { PublicChrome } from "@/components/PublicChrome";
import { SeoJsonLd } from "@/components/SeoJsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import {
  absoluteUrl,
  buildOpenGraph,
  buildTwitter,
  organizationJsonLd,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE_FULL,
  SITE_URL,
} from "@/lib/distribution";
import "./globals.css";

const display = localFont({
  src: "../fonts/source-serif-4-latin.woff2",
  variable: "--font-display",
  weight: "400 700",
  display: "swap",
});

const condensed = localFont({
  src: "../fonts/bebas-neue-latin.woff2",
  variable: "--font-condensed",
  weight: "400",
  display: "swap",
});

const carton = localFont({
  src: "../fonts/cinzel-latin.woff2",
  variable: "--font-carton",
  weight: "500 700",
  display: "swap",
});

const sans = localFont({
  src: "../fonts/source-sans-3-latin.woff2",
  variable: "--font-sans",
  weight: "400 600",
  display: "swap",
});

const serif = localFont({
  src: "../fonts/source-serif-4-latin.woff2",
  variable: "--font-serif",
  weight: "400 700",
  display: "swap",
});

const oswald = localFont({
  src: "../fonts/oswald-latin.woff2",
  variable: "--font-oswald",
  weight: "400 500",
  display: "swap",
});

const verification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE_FULL,
    template: `%s · ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  alternates: {
    canonical: "/",
    types: {
      "application/rss+xml": absoluteUrl("/feed.xml"),
    },
  },
  openGraph: buildOpenGraph({
    title: SITE_TITLE_FULL,
    description: SITE_DESCRIPTION,
    path: "/",
  }),
  twitter: buildTwitter({
    title: SITE_TITLE_FULL,
    description: SITE_DESCRIPTION,
  }),
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  ...(verification
    ? { verification: { google: verification } }
    : {}),
};

export const dynamic = "force-dynamic";

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { hydrateDocuments } = await import("@/lib/persist/file-store");
  const { getCampaignSettings } = await import("@/lib/campaign/settings");
  await hydrateDocuments();
  const campaign = getCampaignSettings();
  return (
    <html lang="fr">
      <body
        className={`${display.variable} ${condensed.variable} ${carton.variable} ${sans.variable} ${serif.variable} ${oswald.variable} min-h-screen bg-ivory text-ink antialiased`}
      >
        <SeoJsonLd data={organizationJsonLd()} />
        <PublicChrome
          header={<SiteHeader />}
          footer={<SiteFooter />}
          campaign={{
            campaignUrl: campaign.campaignUrl,
            active: campaign.status === "active",
            showFloatingButton: campaign.showFloatingButton,
          }}
        >
          {children}
        </PublicChrome>
      </body>
    </html>
  );
}
