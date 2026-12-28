import {
  campaignWidgetUrl,
  configuredCampaignUrl,
  isUluleCampaignUrl,
  youtubeEmbedUrl,
} from "../ulule";
import { parseOfficialCampaignStats } from "./stats";
import { sanitizeCampaignSettings } from "./settings";

function assert(condition: boolean, message: string) {
  if (!condition) throw new Error(message);
}

assert(
  isUluleCampaignUrl("https://fr.ulule.com/88emeecho/"),
  "l’adresse de campagne est acceptée",
);
assert(
  !isUluleCampaignUrl("https://fr.ulule.com/users/88emeecho/"),
  "une adresse de profil est refusée",
);
assert(
  !isUluleCampaignUrl("https://example.com/88emeecho/"),
  "un autre domaine est refusé",
);
assert(
  campaignWidgetUrl("https://fr.ulule.com/88emeecho/") ===
    "https://fr.ulule.com/88emeecho/widget.html",
  "le widget officiel est dérivé de la campagne",
);
assert(
  youtubeEmbedUrl("https://www.youtube.com/watch?v=dQw4w9WgXcQ") ===
    "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ",
  "une vidéo YouTube est convertie en lecteur sans cookie",
);
assert(youtubeEmbedUrl("https://example.com/video") === null, "une vidéo hors YouTube est refusée");

assert(parseOfficialCampaignStats({}) === null, "un objet vide ne produit aucun chiffre");
assert(
  parseOfficialCampaignStats({ goal: 1000, amount_raised: 250, supporters_count: 4 })?.percent === 25,
  "un jeu officiel complet est accepté",
);
assert(
  parseOfficialCampaignStats({ goal: 1000, amount_raised: 250 })?.supporters === null,
  "une collecte officielle reste lisible sans nombre de contributeurs",
);
assert(
  parseOfficialCampaignStats({ goal: 1000 }) === null,
  "un objectif seul ne suffit pas à afficher une collecte",
);

const sanitized = sanitizeCampaignSettings({
  campaignUrl: "https://fr.ulule.com/users/karamba/",
  financialGoal: 0,
  status: "ended",
});
assert(
  sanitized.campaignUrl === configuredCampaignUrl(),
  "une URL de profil est remplacée par l’adresse de campagne",
);
assert(sanitized.financialGoal === null, "un objectif nul n’est pas affiché");
assert(sanitized.status === "ended", "le statut terminé est conservé");
assert(
  sanitized.bannerTitle === "LA MÉMOIRE MÉRITE SON INDÉPENDANCE.",
  "le titre de bannière par défaut est conservé",
);

console.log("ulule campaign tests ok");
