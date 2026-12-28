import { PHOTOS, type CreditedPhoto } from "./media";
import type { GeoRegion } from "./types";

export type FilmRecord = {
  slug: string;
  originalTitle: string;
  director: string;
  country: string;
  year: number;
  runtimeMin: number | null;
  language: string;
  genre: string;
  synopsis: string;
  context: string;
  distinction: string | null;
  category: string;
  region: GeoRegion;
  wikipediaUrl: string;
  legalWatchUrl: string | null;
  photo: CreditedPhoto;
};

export type OriginalDoc = {
  slug: string;
  title: string;
  youtubeId: string;
  synopsis: string;
  region: GeoRegion;
  country: string | null;
  theme: string;
};

export type RecommendedDoc = {
  slug: string;
  originalTitle: string;
  director: string;
  country: string;
  year: number;
  synopsis: string;
  why: string;
  wikipediaUrl: string;
  legalWatchUrl: string | null;
  region: GeoRegion;
  photo: CreditedPhoto;
};

export const FILM_CATEGORIES = [
  "Les classiques",
  "Les films historiques",
  "Les cinéastes oubliés",
  "Les nouvelles générations",
  "Les films des diasporas",
  "Les sorties récentes",
  "La sélection de la semaine",
] as const;

export const films: FilmRecord[] = [
  {
    slug: "la-noire-de",
    originalTitle: "La Noire de…",
    director: "Ousmane Sembène",
    country: "Sénégal, France",
    year: 1966,
    runtimeMin: 65,
    language: "Français",
    genre: "Drame",
    synopsis:
      "Premier long métrage d’Ousmane Sembène, adapté d’une nouvelle de son recueil Voltaïque. Le film suit une jeune femme sénégalaise employée dans une famille française.",
    context:
      "Wikipedia le présente comme le début de long métrage de Sembène, en 1966. Aucune affiche officielle sous licence libre n’a été retenue. La photographie associée montre la Corniche de Dakar.",
    distinction: null,
    category: "Les classiques",
    region: "afrique",
    wikipediaUrl: "https://en.wikipedia.org/wiki/Black_Girl_(1966_film)",
    legalWatchUrl: null,
    photo: PHOTOS.dakarCorniche,
  },
  {
    slug: "touki-bouki",
    originalTitle: "Touki Bouki",
    director: "Djibril Diop Mambéty",
    country: "Sénégal",
    year: 1973,
    runtimeMin: 91,
    language: "Wolof",
    genre: "Drame",
    synopsis:
      "Film sénégalais écrit et réalisé par Djibril Diop Mambéty. Il a été montré au Festival de Cannes 1973 et au 8e Festival international du film de Moscou.",
    context: "Œuvre centrale du cinéma sénégalais des années 1970.",
    distinction: "Sélection Cannes 1973 et Festival de Moscou, selon Wikipedia.",
    category: "Les classiques",
    region: "afrique",
    wikipediaUrl: "https://en.wikipedia.org/wiki/Touki_Bouki",
    legalWatchUrl: null,
    photo: PHOTOS.goreeIsland,
  },
  {
    slug: "yeelen",
    originalTitle: "Yeelen",
    director: "Souleymane Cissé",
    country: "Mali",
    year: 1987,
    runtimeMin: 105,
    language: "Bambara, peul",
    genre: "Drame",
    synopsis:
      "Film malien écrit, réalisé et produit par Souleymane Cissé, d’après une légende bambara. L’époque n’est pas fixée ; le récit est antérieur à la colonisation.",
    context: "Le film est tourné en bambara et en peul.",
    distinction: null,
    category: "Les classiques",
    region: "afrique",
    wikipediaUrl: "https://en.wikipedia.org/wiki/Yeelen",
    legalWatchUrl: null,
    photo: PHOTOS.souleymaneCisse,
  },
  {
    slug: "la-rue-cases-negres",
    originalTitle: "La Rue Cases-Nègres",
    director: "Euzhan Palcy",
    country: "Martinique, France",
    year: 1983,
    runtimeMin: 103,
    language: "Français, créole martiniquais",
    genre: "Drame",
    synopsis:
      "Film d’Euzhan Palcy situé en Martinique dans les années 1930, d’après un récit semi-autobiographique. Il montre le travail de la canne et l’enfance dans cet ordre social.",
    context: "Wikipedia indique une production française et un ancrage martiniquais.",
    distinction: null,
    category: "Les films des diasporas",
    region: "caraibes-antilles",
    wikipediaUrl: "https://en.wikipedia.org/wiki/Sugar_Cane_Alley",
    legalWatchUrl: null,
    photo: PHOTOS.euzhanPalcy,
  },
  {
    slug: "the-harder-they-come",
    originalTitle: "The Harder They Come",
    director: "Perry Henzell",
    country: "Jamaïque",
    year: 1972,
    runtimeMin: 109,
    language: "Langues non reprises dans la vérification",
    genre: "Drame",
    synopsis:
      "Film jamaïcain réalisé par Perry Henzell, coécrit avec Trevor D. Rhone, avec Jimmy Cliff. Le film et sa bande originale ont contribué à faire connaître le reggae hors de Jamaïque.",
    context: "La durée de 109 minutes est celle de la fiche, avec une référence BBFC.",
    distinction: null,
    category: "Les films des diasporas",
    region: "caraibes-antilles",
    wikipediaUrl: "https://en.wikipedia.org/wiki/The_Harder_They_Come",
    legalWatchUrl: null,
    photo: PHOTOS.kingston,
  },
  {
    slug: "borom-sarret",
    originalTitle: "Borom Sarret",
    director: "Ousmane Sembène",
    country: "Sénégal",
    year: 1963,
    runtimeMin: 18,
    language: "Français",
    genre: "Court métrage",
    synopsis:
      "Court métrage d’Ousmane Sembène, souvent présenté comme le premier film réalisé en Afrique par un Africain sur lequel il avait un contrôle complet.",
    context: "La formule de primauté est celle de Wikipedia et doit être lue comme telle.",
    distinction: null,
    category: "Les classiques",
    region: "afrique",
    wikipediaUrl: "https://en.wikipedia.org/wiki/Borom_Sarret",
    legalWatchUrl: null,
    photo: PHOTOS.dakarCornicheEst,
  },
  {
    slug: "yaaba",
    originalTitle: "Yaaba",
    director: "Idrissa Ouédraogo",
    country: "Burkina Faso",
    year: 1989,
    runtimeMin: 90,
    language: "Mooré",
    genre: "Drame",
    synopsis:
      "Film burkinabè écrit, produit et réalisé par Idrissa Ouédraogo. Wikipedia le compte parmi les films les plus connus de l’Afrique francophone subsaharienne.",
    context: "Tourné en mooré.",
    distinction: "Prix Sakura d’or au Festival de Tokyo 1989, selon Wikipedia.",
    category: "Les classiques",
    region: "afrique",
    wikipediaUrl: "https://en.wikipedia.org/wiki/Yaaba",
    legalWatchUrl: null,
    photo: PHOTOS.ouagaFespaco,
  },
  {
    slug: "atlantique",
    originalTitle: "Atlantique",
    director: "Mati Diop",
    country: "Coproduction internationale",
    year: 2019,
    runtimeMin: 104,
    language: "Langues non reprises : la fiche n’a pas été relue sur ce point",
    genre: "Drame",
    synopsis:
      "Premier long métrage de Mati Diop, sélectionné en compétition pour la Palme d’or à Cannes 2019.",
    context: "La fiche Wikipedia consultée confirme la sélection cannoise et le statut de premier long métrage.",
    distinction: "Compétition officielle, Cannes 2019.",
    category: "Les nouvelles générations",
    region: "afrique",
    wikipediaUrl: "https://en.wikipedia.org/wiki/Atlantics",
    legalWatchUrl: null,
    photo: PHOTOS.matiDiop,
  },
  {
    slug: "rafiki",
    originalTitle: "Rafiki",
    director: "Wanuri Kahiu",
    country: "Kenya",
    year: 2018,
    runtimeMin: 83,
    language: "Langues non reprises dans la vérification",
    genre: "Drame",
    synopsis:
      "Film kenyan de Wanuri Kahiu sur l’histoire d’amour entre deux jeunes femmes, Kena et Ziki, sous la pression familiale et politique.",
    context: "La fiche consultée confirme le pays, l’année, la durée et le sujet.",
    distinction: null,
    category: "Les nouvelles générations",
    region: "afrique",
    wikipediaUrl: "https://en.wikipedia.org/wiki/Rafiki_(film)",
    legalWatchUrl: null,
    photo: PHOTOS.wanuriKahiu,
  },
  {
    slug: "moolaade",
    originalTitle: "Moolaadé",
    director: "Ousmane Sembène",
    country: "Production non détaillée dans l’extrait relu",
    year: 2004,
    runtimeMin: 124,
    language: "Peul, selon la fiche",
    genre: "Drame",
    synopsis:
      "Film de 2004 écrit et réalisé par Ousmane Sembène. Il traite de l’excision.",
    context: "La fiche consultée confirme l’année, le réalisateur et la durée.",
    distinction: null,
    category: "Les films historiques",
    region: "afrique",
    wikipediaUrl: "https://en.wikipedia.org/wiki/Moolaadé",
    legalWatchUrl: null,
    photo: PHOTOS.ouagaFespaco,
  },
  {
    slug: "mandabi",
    originalTitle: "Mandabi",
    director: "Ousmane Sembène",
    country: "Sénégal, France",
    year: 1968,
    runtimeMin: 92,
    language: "Wolof, français",
    genre: "Drame",
    synopsis:
      "Adaptation du roman Le Mandat. Wikipedia le présente comme le premier long métrage en wolof.",
    context: "Tourné en wolof et en français.",
    distinction: null,
    category: "Les classiques",
    region: "afrique",
    wikipediaUrl: "https://en.wikipedia.org/wiki/Mandabi",
    legalWatchUrl: null,
    photo: PHOTOS.dakarGoreeSunset,
  },
  {
    slug: "hyenes",
    originalTitle: "Hyènes",
    director: "Djibril Diop Mambéty",
    country: "Sénégal",
    year: 1992,
    runtimeMin: 110,
    language: "Wolof",
    genre: "Drame",
    synopsis:
      "Adaptation sénégalaise de la pièce de Friedrich Dürrenmatt, La Visite de la vieille dame. Le récit d’amour et de vengeance sert aussi une critique du néocolonialisme.",
    context: "Film en wolof.",
    distinction: null,
    category: "Les classiques",
    region: "afrique",
    wikipediaUrl: "https://en.wikipedia.org/wiki/Hyenas_(1992_film)",
    legalWatchUrl: null,
    photo: PHOTOS.dakarCorniche,
  },
  {
    slug: "bamako",
    originalTitle: "Bamako",
    director: "Abderrahmane Sissako",
    country: "Récit situé à Bamako",
    year: 2006,
    runtimeMin: 115,
    language: "Français, bambara",
    genre: "Docudrame",
    synopsis:
      "Docudrame d’Abderrahmane Sissako : un procès fictif, dans une cour de Bamako, sur le rôle de la Banque mondiale et du FMI dans la pauvreté en Afrique.",
    context: "Le film mêle fiction et parole documentaire.",
    distinction: null,
    category: "Les films historiques",
    region: "afrique",
    wikipediaUrl: "https://en.wikipedia.org/wiki/Bamako_(film)",
    legalWatchUrl: null,
    photo: PHOTOS.sissako,
  },
  {
    slug: "sankofa",
    originalTitle: "Sankofa",
    director: "Haile Gerima",
    country: "Burkina Faso, Allemagne, Ghana, États-Unis, Royaume-Uni",
    year: 1993,
    runtimeMin: 124,
    language: "Anglais",
    genre: "Drame",
    synopsis:
      "Film écrit et réalisé par Haile Gerima, centré sur la traite atlantique. Wikipedia le présente comme une production éthiopienne.",
    context: "Les pays de production listés par la fiche incluent aussi le Burkina Faso, l’Allemagne, le Ghana, les États-Unis et le Royaume-Uni.",
    distinction: null,
    category: "Les films des diasporas",
    region: "afrique",
    wikipediaUrl: "https://en.wikipedia.org/wiki/Sankofa_(film)",
    legalWatchUrl: null,
    photo: PHOTOS.capeCoastCastle,
  },
  {
    slug: "xala",
    originalTitle: "Xala",
    director: "Ousmane Sembène",
    country: "Sénégal",
    year: 1975,
    runtimeMin: null,
    language: "Langues non reprises dans la vérification",
    genre: "Comédie satirique",
    synopsis:
      "Comédie satirique d’Ousmane Sembène, adaptation de son roman de 1973. La durée n’a pas été revérifiée lors de cette publication.",
    context: "La fiche Wikipedia confirme l’année, le réalisateur et l’adaptation.",
    distinction: null,
    category: "La sélection de la semaine",
    region: "afrique",
    wikipediaUrl: "https://en.wikipedia.org/wiki/Xala",
    legalWatchUrl: null,
    photo: PHOTOS.goreeIsland,
  },
];

function original(
  youtubeId: string,
  title: string,
  region: GeoRegion,
  country: string | null,
): OriginalDoc {
  return {
    slug: youtubeId.toLowerCase(),
    title,
    youtubeId,
    synopsis: `Documentaire publié par la chaîne officielle du 88ème Écho.`,
    region,
    country,
    theme: "Productions du 88ème Écho",
  };
}

export const originalDocs: OriginalDoc[] = [
  original("42sC1zd5w5s", "Que reste-t-il vraiment de la culture ancestrale des Jarawa ?", "asie-moyen-orient", "Inde"),
  original("Bs3Ut4u02J8", "Diego Garcia : ils ont vidé l'île pour une base militaire américaine", "afrique", null),
  original("vyGxpsqhjSQ", "Pourquoi l'eau est contaminée en Guadeloupe", "caraibes-antilles", "Guadeloupe"),
  original("vAStNNjfifQ", "De la servitude à l’université : l’incroyable destin de Juan Latino", "europe", "Espagne"),
  original("35Pl7p-lUoQ", "Il tend la main pour la paix… et son tueur écrit l'histoire | Koitalel, Kenya 1905", "afrique", "Kenya"),
  original("iV-y2ejDfSo", "Elle a bâti l'école où Mandela a voté — Nokutela Dube", "afrique", "Afrique du Sud"),
  original("zp4yDOyySno", "Ira Aldridge : rejeté à Londres, acclamé en Russie, l'acteur noir oublié", "europe", null),
  original("1jBdOw5cjho", "Robert Robinson : un ouvrier noir piégé 44 ans en URSS (partie 1)", "europe", null),
  original("yQIkc1zjmb8", "Fils d'esclaves, il devient le roi des nuits de Moscou | Frederick Bruce Thomas (1/2)", "europe", null),
  original("2cMHK2_ivG0", "Partie pour quelques jours, elle n'a jamais revu son île", "afrique", null),
];

export const recommendedDocs: RecommendedDoc[] = [
  {
    slug: "i-am-not-your-negro",
    originalTitle: "I Am Not Your Negro",
    director: "Raoul Peck",
    country: "Haïti, France, États-Unis",
    year: 2016,
    synopsis:
      "Documentaire de Raoul Peck à partir du manuscrit inachevé de James Baldwin, Remember This House. La narration est dite par Samuel L. Jackson.",
    why: "Un cinéaste haïtien y travaille une mémoire afro-américaine à partir d’un texte de Baldwin.",
    wikipediaUrl: "https://en.wikipedia.org/wiki/I_Am_Not_Your_Negro",
    legalWatchUrl: null,
    region: "caraibes-antilles",
    photo: PHOTOS.raoulPeck,
  },
  {
    slug: "life-and-debt",
    originalTitle: "Life and Debt",
    director: "Stephanie Black",
    country: "Jamaïque, production américaine selon la fiche",
    year: 2001,
    synopsis:
      "Documentaire de Stephanie Black sur la situation économique et sociale de la Jamaïque après la mondialisation, notamment le rôle du FMI et de la Banque mondiale.",
    why: "Le film regarde la Jamaïque par son économie contemporaine, pas seulement par son passé colonial.",
    wikipediaUrl: "https://en.wikipedia.org/wiki/Life_and_Debt",
    legalWatchUrl: null,
    region: "caraibes-antilles",
    photo: PHOTOS.kingston,
  },
];

export function getFilm(slug: string): FilmRecord | undefined {
  return films.find((film) => film.slug === slug);
}

export function getRecommendedDoc(slug: string): RecommendedDoc | undefined {
  return recommendedDocs.find((doc) => doc.slug === slug);
}
