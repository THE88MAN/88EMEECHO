import { readJsonFile, writeJsonFile } from "@/lib/persist/file-store";
import {
  configuredCampaignUrl,
  isSafeCoverSrc,
  isUluleCampaignUrl,
  normalizeCampaignUrl,
  ULULE_TRUST_LINE,
  youtubeEmbedUrl,
} from "@/lib/ulule";

export type CampaignStatus = "active" | "ended";

export type CampaignFaqItem = { question: string; answer: string };

export type CampaignSettings = {
  campaignUrl: string;
  title: string;
  bannerTitle: string;
  bannerSubtitle: string;
  primaryCta: string;
  secondaryCta: string;
  supportText: string;
  founderText: string;
  historyText: string;
  missionText: string;
  reasonsText: string;
  needsText: string;
  goalsText: string;
  faq: CampaignFaqItem[];
  coverSrc: string;
  videoUrl: string;
  financialGoal: number | null;
  showHomeBanner: boolean;
  showSupportBoxes: boolean;
  showFloatingButton: boolean;
  status: CampaignStatus;
  thanksTitle: string;
  thanksBody: string;
  bilanText: string;
};

const STORE = "ulule-campaign";

export const DEFAULT_FAQ: CampaignFaqItem[] = [
  {
    question: "Où se fait la contribution ?",
    answer:
      "Uniquement sur la page officielle Ulule. Le 88ème Écho n’encaisse aucun paiement et n’ouvre aucun autre parcours de contribution.",
  },
  {
    question: "Pourquoi certains chiffres n’apparaissent-ils pas ici ?",
    answer:
      "Le site n’affiche un objectif, un montant collecté, un pourcentage, un nombre de contributeurs ou un temps restant que lorsque ces données officielles sont accessibles. Aucun chiffre n’est inventé pour remplir la page.",
  },
  {
    question: "La lecture du journal reste-t-elle libre ?",
    answer:
      "Oui. Les articles, les documentaires et les rubriques restent accessibles. La contribution sert à construire le média, elle ne conditionne pas la lecture.",
  },
  {
    question: "À quoi sert le soutien ?",
    answer:
      "À la recherche historique, à la production documentaire, aux droits d’archives, au journal numérique, aux enquêtes de terrain et à l’indépendance économique du média.",
  },
  {
    question: "Que se passe-t-il lorsque la campagne est terminée ?",
    answer:
      "Les appels à contribution sont remplacés par un message de remerciement et un bilan. Le lien vers la page Ulule reste disponible pour consulter la campagne.",
  },
];

export function defaultCampaignSettings(): CampaignSettings {
  return {
    campaignUrl: configuredCampaignUrl(),
    title: "88ᵉ ÉCHO | Le média indépendant qui restaure la mémoire.",
    bannerTitle: "LA MÉMOIRE MÉRITE SON INDÉPENDANCE.",
    bannerSubtitle:
      "Soutenez la construction d'un média documentaire indépendant consacré à l'histoire africaine et afro-diasporique.",
    primaryCta: "JE SOUTIENS LE 88ÈME ÉCHO.",
    secondaryCta: "DÉCOUVRIR LA CAMPAGNE.",
    supportText:
      "Le 88ème Écho est un média indépendant. Si notre travail vous apporte quelque chose, contribuez à son avenir. Parce que la mémoire aussi, ça se libère.",
    founderText:
      "Le 88ème Écho est fondé et dirigé par Karamba Gassama, fondateur et directeur éditorial. La rédaction écrit en français, distingue les faits des hypothèses, et ne publie pas un texte au nom du directeur sans sa validation.",
    historyText:
      "Le média existe depuis avril 2025. Depuis cette date, il documente les histoires africaines, afro-diasporiques, caribéennes et antillaises, et publie des articles, des dossiers, des archives et des documentaires déjà vérifiés.",
    missionText:
      "Documenter les mémoires oubliées, transmettre des connaissances vérifiées et rendre visibles les récits insuffisamment représentés. Chaque contenu s’appuie sur des sources datées. Une photographie de lieu n’est pas présentée comme la preuve d’un événement.",
    reasonsText:
      "La mémoire ne doit plus dépendre de ceux qui l’effacent. La campagne sert à construire un média documentaire indépendant, capable de poursuivre ce travail sans dépendre d’un financement qui orienterait la ligne éditoriale.",
    needsText:
      "Les besoins portent sur la recherche historique, la production documentaire, l’acquisition de droits sur les archives, le développement du journal numérique, les enquêtes de terrain, les collaborations avec des chercheurs et des cinéastes, et l’indépendance économique du média. Aucun montant n’est avancé ici tant qu’il n’est pas établi par la campagne officielle ou saisi après vérification.",
    goalsText:
      "Poursuivre les productions documentaires, développer le journal numérique, préserver les archives historiques et créer une communauté autour de la transmission. Les objectifs chiffrés de la collecte restent ceux publiés sur Ulule.",
    faq: DEFAULT_FAQ,
    coverSrc: "/media/banniere-karamba.jpg",
    videoUrl: "",
    financialGoal: null,
    showHomeBanner: true,
    showSupportBoxes: true,
    showFloatingButton: true,
    status: "active",
    thanksTitle: "Merci à celles et ceux qui ont soutenu le 88ème Écho.",
    thanksBody:
      "La campagne de financement est terminée. Le journal continue de documenter les mémoires africaines et afro-diasporiques.",
    bilanText:
      "Le bilan de la campagne est celui publié sur la page officielle Ulule. Aucun montant n’est recopié ici s’il n’a pas été vérifié.",
  };
}

function text(value: unknown, fallback: string, max = 4000): string {
  if (typeof value !== "string") return fallback;
  const clean = value.replace(/\s+/g, " ").trim();
  if (!clean) return fallback;
  return clean.slice(0, max);
}

function optionalText(value: unknown, fallback: string, max = 4000): string {
  if (typeof value !== "string") return fallback;
  return value.replace(/\s+/g, " ").trim().slice(0, max);
}

export function sanitizeCampaignSettings(input: unknown): CampaignSettings {
  const base = defaultCampaignSettings();
  const raw = input && typeof input === "object" ? (input as Record<string, unknown>) : {};
  const campaignUrl =
    typeof raw.campaignUrl === "string" && isUluleCampaignUrl(raw.campaignUrl)
      ? normalizeCampaignUrl(raw.campaignUrl)
      : base.campaignUrl;
  const coverSrc =
    typeof raw.coverSrc === "string" && isSafeCoverSrc(raw.coverSrc.trim())
      ? raw.coverSrc.trim()
      : base.coverSrc;
  const videoUrl =
    typeof raw.videoUrl === "string" && (raw.videoUrl.trim() === "" || youtubeEmbedUrl(raw.videoUrl))
      ? raw.videoUrl.trim()
      : base.videoUrl;
  const goalRaw = raw.financialGoal;
  let financialGoal: number | null = null;
  if (typeof goalRaw === "number" && Number.isInteger(goalRaw) && goalRaw > 0 && goalRaw <= 10_000_000) {
    financialGoal = goalRaw;
  } else if (typeof goalRaw === "string" && goalRaw.trim()) {
    const parsed = Number(goalRaw.trim());
    if (Number.isInteger(parsed) && parsed > 0 && parsed <= 10_000_000) financialGoal = parsed;
  }
  const faq = Array.isArray(raw.faq)
    ? raw.faq
        .map((item) => {
          if (!item || typeof item !== "object") return null;
          const row = item as Record<string, unknown>;
          const question = text(row.question, "", 240);
          const answer = text(row.answer, "", 1200);
          if (!question || !answer) return null;
          return { question, answer };
        })
        .filter((item): item is CampaignFaqItem => item !== null)
        .slice(0, 12)
    : base.faq;

  return {
    campaignUrl,
    title: text(raw.title, base.title, 180),
    bannerTitle: text(raw.bannerTitle, base.bannerTitle, 160),
    bannerSubtitle: text(raw.bannerSubtitle, base.bannerSubtitle, 400),
    primaryCta: text(raw.primaryCta, base.primaryCta, 80),
    secondaryCta: text(raw.secondaryCta, base.secondaryCta, 80),
    supportText: text(raw.supportText, base.supportText, 500),
    founderText: text(raw.founderText, base.founderText, 2000),
    historyText: text(raw.historyText, base.historyText, 2000),
    missionText: text(raw.missionText, base.missionText, 2000),
    reasonsText: text(raw.reasonsText, base.reasonsText, 2000),
    needsText: text(raw.needsText, base.needsText, 2000),
    goalsText: text(raw.goalsText, base.goalsText, 2000),
    faq: faq.length > 0 ? faq : base.faq,
    coverSrc,
    videoUrl,
    financialGoal,
    showHomeBanner: raw.showHomeBanner !== false,
    showSupportBoxes: raw.showSupportBoxes !== false,
    showFloatingButton: raw.showFloatingButton !== false,
    status: raw.status === "ended" ? "ended" : "active",
    thanksTitle: text(raw.thanksTitle, base.thanksTitle, 180),
    thanksBody: text(raw.thanksBody, base.thanksBody, 800),
    bilanText: optionalText(raw.bilanText, base.bilanText, 2000) || base.bilanText,
  };
}

export function getCampaignSettings(): CampaignSettings {
  const stored = readJsonFile<unknown>(STORE, null);
  if (!stored) return defaultCampaignSettings();
  return sanitizeCampaignSettings(stored);
}

export function campaignSaveError(input: unknown): string | null {
  const raw = input && typeof input === "object" ? (input as Record<string, unknown>) : {};
  if (typeof raw.campaignUrl !== "string" || !isUluleCampaignUrl(raw.campaignUrl)) {
    return "Indiquez l’adresse HTTPS d’une campagne Ulule, pas celle d’un profil.";
  }
  if (typeof raw.coverSrc !== "string" || !isSafeCoverSrc(raw.coverSrc.trim())) {
    return "La couverture doit être un chemin local du site, par exemple /media/banniere-karamba.jpg.";
  }
  if (typeof raw.videoUrl === "string" && raw.videoUrl.trim() && !youtubeEmbedUrl(raw.videoUrl)) {
    return "La vidéo doit être une adresse YouTube HTTPS, ou rester vide.";
  }
  if (raw.financialGoal !== null && raw.financialGoal !== undefined && raw.financialGoal !== "") {
    const goal =
      typeof raw.financialGoal === "number"
        ? raw.financialGoal
        : typeof raw.financialGoal === "string"
          ? Number(raw.financialGoal.trim())
          : Number.NaN;
    if (!Number.isInteger(goal) || goal <= 0 || goal > 10_000_000) {
      return "L’objectif financier doit être un nombre entier d’euros, ou rester vide.";
    }
  }
  return null;
}

export async function saveCampaignSettings(input: unknown): Promise<CampaignSettings> {
  const settings = sanitizeCampaignSettings(input);
  await writeJsonFile(STORE, settings);
  return settings;
}

export function campaignIsActive(settings: CampaignSettings): boolean {
  return settings.status === "active";
}

export { ULULE_TRUST_LINE };
