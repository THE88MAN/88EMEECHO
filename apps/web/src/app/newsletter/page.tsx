import type { Metadata } from "next";
import Link from "next/link";
import { NewsletterForm } from "@/components/NewsletterForm";
import { PageMasthead } from "@/components/journal/PageMasthead";

export const metadata: Metadata = { title: "Newsletter" };

export default function NewsletterPage() {
  return (
    <div className="paper text-ink">
      <PageMasthead
        kicker="S’abonner"
        title="Newsletter"
        dek="Inscription gratuite. Aucun e-mail n’est envoyé tant que la messagerie n’est pas branchée."
      />
      <div className="mx-auto max-w-3xl px-[4vw] py-12">
        <NewsletterForm source="newsletter-page" />
        <p className="mt-8 font-serif text-sm text-ink/55">
          <Link href="/feed.xml" className="text-gold hover:underline">
            Flux RSS
          </Link>
          {" · "}
          <Link href="/rejoindre" className="text-gold hover:underline">
            Rejoindre
          </Link>
        </p>
      </div>
    </div>
  );
}
