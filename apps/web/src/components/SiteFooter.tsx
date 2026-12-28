import Image from "next/image";
import Link from "next/link";
import { NewsletterForm } from "@/components/NewsletterForm";
import { UluleLink } from "@/components/campaign/UluleLink";
import { getCampaignSettings } from "@/lib/campaign/settings";
import { mainNav } from "@/lib/nav";

export function SiteFooter() {
  const campaign = getCampaignSettings();
  return (
    <footer className="border-t border-gold/20 bg-ink">
      <div className="mx-auto grid max-w-salle gap-10 px-[4vw] py-14 md:grid-cols-4">
        <div>
          <Link href="/" aria-label="LE 88ÈME ÉCHO — Accueil">
            <Image
              src="/logo-88eme-echo.png"
              alt="Logo LE 88ÈME ÉCHO"
              width={72}
              height={72}
              className="h-16 w-16 object-cover"
            />
          </Link>
          <p className="mt-4 max-w-sm font-serif text-sm leading-relaxed text-ivory/70">
            Média indépendant. Histoires africaines, caribéennes et
            afro-diasporiques.
          </p>
        </div>
        <div>
          <p className="section-kicker">Rubriques</p>
          <ul className="mt-3 space-y-2 font-sans text-sm text-ivory/75">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-gold">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/rejoindre" className="hover:text-gold">
                Rejoindre
              </Link>
            </li>
            <li>
              <Link href="/soutenir" className="hover:text-gold">
                Soutenir le média
              </Link>
            </li>
            <li>
              <UluleLink href={campaign.campaignUrl} placement="pied-de-page" className="hover:text-gold">
                Campagne Ulule
              </UluleLink>
            </li>
          </ul>
        </div>
        <div>
          <p className="section-kicker">Transparence</p>
          <ul className="mt-3 space-y-2 font-sans text-sm text-ivory/75">
            <li>
              <Link href="/charte" className="hover:text-gold">
                Charte éditoriale
              </Link>
            </li>
            <li>
              <Link href="/corrections" className="hover:text-gold">
                Politique de correction
              </Link>
            </li>
            <li>
              <Link href="/sources" className="hover:text-gold">
                Sources
              </Link>
            </li>
            <li>
              <Link href="/mentions-legales" className="hover:text-gold">
                Mentions légales
              </Link>
            </li>
            <li>
              <Link href="/confidentialite" className="hover:text-gold">
                Confidentialité
              </Link>
            </li>
            <li>
              <Link href="/feed.xml" className="hover:text-gold">
                Flux RSS
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="section-kicker">Newsletter</p>
          <p className="mt-3 font-serif text-sm leading-relaxed text-ivory/65">
            Inscription gratuite. Aucun e-mail n’est encore envoyé.
          </p>
          <NewsletterForm source="footer" compact />
        </div>
      </div>
      <div className="border-t border-white/5 px-[4vw] py-5 text-center font-serif text-sm italic text-ivory/55">
        Parce que la mémoire aussi, ça se libère.
      </div>
    </footer>
  );
}
