import type { Metadata } from "next";
import {
  Bebas_Neue,
  Cinzel,
  Oswald,
  Source_Sans_3,
  Source_Serif_4,
} from "next/font/google";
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

const display = Source_Serif_4({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const condensed = Bebas_Neue({
  variable: "--font-condensed",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

const carton = Cinzel({
  variable: "--font-carton",
  subsets: ["latin"],
  weight: ["500", "700"],
  display: "swap",
});

const sans = Source_Sans_3({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const serif = Source_Serif_4({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "600"],
  display: "swap",
});

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  weight: ["400", "500"],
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

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { hydrateDocuments } = await import("@/lib/persist/file-store");
  await hydrateDocuments();
  return (
    <html lang="fr">
      <body
        className={`${display.variable} ${condensed.variable} ${carton.variable} ${sans.variable} ${serif.variable} ${oswald.variable} min-h-screen bg-ivory text-ink antialiased`}
      >
        <SeoJsonLd data={organizationJsonLd()} />
        <PublicChrome header={<SiteHeader />} footer={<SiteFooter />}>
          {children}
        </PublicChrome>
      </body>
    </html>
  );
}
