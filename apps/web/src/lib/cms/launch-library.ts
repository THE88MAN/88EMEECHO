import { PHOTOS, type CreditedPhoto } from "./media";
import type { GeoRegion, LibraryAsset, LibraryDossier } from "./types";

const PUBLISHED = "2026-12-24T04:00:00Z";

function asset(
  id: string,
  photo: CreditedPhoto,
  title: string,
  place: string,
  dateLabel: string,
): LibraryAsset {
  return {
    id,
    kind: "photo",
    title,
    caption: photo.caption,
    provenance: `${photo.credit}. Wikimedia Commons. ${photo.sourceUrl}`,
    isAiReconstitution: false,
    imageSrc: photo.src,
    credit: photo.credit,
    license: photo.license,
    sourceUrl: photo.sourceUrl,
    reuseTerms: `${photo.license}. Réutilisation selon cette licence, avec crédit.`,
    dateLabel,
    place,
  };
}

function dossier(input: {
  id: string;
  slug: string;
  title: string;
  summary: string;
  presentation: string;
  country: string | null;
  region: GeoRegion | null;
  sourceIds: string[];
  articleIds: string[];
  assets: LibraryAsset[];
  citation: string;
  citationUrl: string;
}): LibraryDossier {
  return {
    id: input.id,
    slug: input.slug,
    title: input.title,
    summary: input.summary,
    presentation: input.presentation,
    status: "PUBLIE",
    facetIds: [],
    timeline: [],
    assets: input.assets,
    biblio: [
      {
        id: `bib-${input.id}`,
        citation: input.citation,
        url: input.citationUrl,
      },
    ],
    articleIds: input.articleIds,
    sourceIds: input.sourceIds,
    videoTitles: [],
    publishedAt: PUBLISHED,
    country: input.country,
    region: input.region,
    isDemo: false,
  };
}

export const launchDossiers: LibraryDossier[] = [
  dossier({
    id: "dos-grand-zimbabwe",
    slug: "grand-zimbabwe",
    title: "Grand Zimbabwe",
    summary: "Photographie du site et renvoi à la fiche UNESCO d’inscription de 1986.",
    presentation:
      "Cette pièce est une photographie contemporaine du paysage de Grand Zimbabwe, créditée et sous licence libre. Elle n’est pas une archive ancienne. Le contexte historique est celui de la fiche UNESCO.",
    country: "Zimbabwe",
    region: "afrique",
    sourceIds: ["src-unesco-364"],
    articleIds: ["hist-grand-zimbabwe"],
    assets: [
      asset("arc-grand-zimbabwe", PHOTOS.greatZimbabwe, "Paysage de Grand Zimbabwe", "Masvingo, Zimbabwe", "Photographie contemporaine"),
    ],
    citation: "UNESCO World Heritage Centre, Great Zimbabwe National Monument, liste 364.",
    citationUrl: "https://whc.unesco.org/en/list/364",
  }),
  dossier({
    id: "dos-askia",
    slug: "tombeau-des-askia",
    title: "Tombeau des Askia",
    summary: "Photographie de la tour de Gao et fiche UNESCO de 2004.",
    presentation:
      "Photographie du monument, distincte d’une archive d’époque. Le texte de référence est la fiche du patrimoine mondial.",
    country: "Mali",
    region: "afrique",
    sourceIds: ["src-unesco-1139"],
    articleIds: ["hist-tombeau-askia"],
    assets: [asset("arc-askia", PHOTOS.askia, "Tombeau des Askia", "Gao, Mali", "Photographie contemporaine")],
    citation: "UNESCO World Heritage Centre, Tomb of Askia, liste 1139.",
    citationUrl: "https://whc.unesco.org/en/list/1139",
  }),
  dossier({
    id: "dos-djenne",
    slug: "djenne",
    title: "Djenné",
    summary: "Photographie de la Grande Mosquée et fiche des vieilles villes de Djenné.",
    presentation:
      "La photographie montre la mosquée. Le bien UNESCO comprend aussi le tissu urbain et quatre sites archéologiques.",
    country: "Mali",
    region: "afrique",
    sourceIds: ["src-unesco-116"],
    articleIds: ["hist-djenne"],
    assets: [asset("arc-djenne", PHOTOS.djenne, "Grande mosquée de Djenné", "Djenné, Mali", "Photographie contemporaine")],
    citation: "UNESCO World Heritage Centre, Old Towns of Djenné, liste 116.",
    citationUrl: "https://whc.unesco.org/en/list/116",
  }),
  dossier({
    id: "dos-robben",
    slug: "robben-island",
    title: "Robben Island",
    summary: "Photographie du mur et du mirador, avec la fiche UNESCO de 1999.",
    presentation:
      "Photographie du lieu. Elle documente l’architecture carcérale visible, pas l’identité d’un prisonnier.",
    country: "Afrique du Sud",
    region: "afrique",
    sourceIds: ["src-unesco-916"],
    articleIds: ["hist-robben-island"],
    assets: [asset("arc-robben", PHOTOS.robben, "Mur et mirador de Robben Island", "Robben Island, Afrique du Sud", "Photographie contemporaine")],
    citation: "UNESCO World Heritage Centre, Robben Island, liste 916.",
    citationUrl: "https://whc.unesco.org/en/list/916",
  }),
  dossier({
    id: "dos-lalibela",
    slug: "lalibela",
    title: "Lalibela",
    summary: "Photographie de Bete Giyorgis et fiche UNESCO de 1978.",
    presentation: "Photographie de l’église rupestre. Le bien comprend onze églises.",
    country: "Éthiopie",
    region: "afrique",
    sourceIds: ["src-unesco-18"],
    articleIds: ["hist-lalibela"],
    assets: [asset("arc-lalibela", PHOTOS.lalibela, "Bete Giyorgis", "Lalibela, Éthiopie", "Photographie contemporaine")],
    citation: "UNESCO World Heritage Centre, Rock-Hewn Churches, Lalibela, liste 18.",
    citationUrl: "https://whc.unesco.org/en/list/18",
  }),
  dossier({
    id: "dos-haiti",
    slug: "parc-national-historique-haiti",
    title: "Parc national historique d’Haïti",
    summary: "Photographie de la Citadelle Laferrière et fiche UNESCO de 1982.",
    presentation:
      "Photographie du monument. Le parc comprend aussi Sans-Souci et Ramiers.",
    country: "Haïti",
    region: "caraibes-antilles",
    sourceIds: ["src-unesco-180"],
    articleIds: ["hist-citadelle-haiti"],
    assets: [asset("arc-citadelle", PHOTOS.citadelle, "Citadelle Laferrière", "Nord d’Haïti", "Photographie contemporaine")],
    citation:
      "UNESCO World Heritage Centre, National History Park – Citadel, Sans Souci, Ramiers, liste 180.",
    citationUrl: "https://whc.unesco.org/en/list/180",
  }),
  dossier({
    id: "dos-villes-caribe-afrique",
    slug: "villes-contemporaines",
    title: "Villes contemporaines",
    summary: "Photographies de Kingston, Montego Bay, Nairobi et Lagos, créditées et séparées des articles d’actualité.",
    presentation:
      "Ces images montrent des villes vivantes. Elles ne sont pas des photographies des événements de décembre 2026 racontés dans les articles.",
    country: null,
    region: null,
    sourceIds: [],
    articleIds: [],
    assets: [
      asset("arc-kingston", PHOTOS.kingston, "Waterfront de Kingston", "Kingston, Jamaïque", "Photographie contemporaine"),
      asset("arc-montego", PHOTOS.montego, "Montego Bay", "Montego Bay, Jamaïque", "Photographie contemporaine"),
      asset("arc-nairobi", PHOTOS.nairobi, "Nairobi", "Nairobi, Kenya", "Photographie contemporaine"),
      asset("arc-lagos", PHOTOS.lagos, "Lagos", "Lagos, Nigeria", "Photographie contemporaine"),
    ],
    citation: "Wikimedia Commons, fichiers crédités dans chaque pièce.",
    citationUrl: "https://commons.wikimedia.org/",
  }),
];
