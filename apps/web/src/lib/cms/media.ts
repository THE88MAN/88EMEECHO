export type CreditedPhoto = {
  src: string;
  alt: string;
  credit: string;
  license: string;
  sourceUrl: string;
  caption: string;
};

export const PHOTOS = {
  greatZimbabwe: {
    src: "/media/great-zimbabwe.jpg",
    alt: "Paysage et vestiges du site de Grand Zimbabwe",
    credit: "Todinirunganga",
    license: "CC BY-SA 4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Great_Zimbabwe.jpg",
    caption:
      "Photographie du monument de Grand Zimbabwe. Elle n’illustre pas un événement d’actualité.",
  },
  robben: {
    src: "/media/robben-island.jpg",
    alt: "Mur et mirador de Robben Island",
    credit: "Carolina Ödman",
    license: "CC BY-SA 2.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Robben_Island.jpg",
    caption: "Photographie de Robben Island. Archive visuelle du lieu, pas une une d’actualité.",
  },
  lalibela: {
    src: "/media/lalibela.jpg",
    alt: "Église rupestre Bete Giyorgis à Lalibela",
    credit: "Bernard Gagnon",
    license: "CC BY-SA 3.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Bete_Giyorgis_01.jpg",
    caption: "Bete Giyorgis, Lalibela. Photographie du lieu.",
  },
  citadelle: {
    src: "/media/citadelle-haiti.jpg",
    alt: "Citadelle Laferrière, Haïti",
    credit: "Alex Proimos",
    license: "CC BY 2.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:The_Citadelle_Laferri%C3%A8re,_Haiti_(7761638618).jpg",
    caption: "Citadelle Laferrière, nord d’Haïti. Photographie du monument.",
  },
  djenne: {
    src: "/media/djenne.jpg",
    alt: "Grande mosquée de Djenné",
    credit: "Andy Gilham",
    license: "CC BY-SA 3.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Great_Mosque_of_Djenn%C3%A9_1.jpg",
    caption: "Grande mosquée de Djenné. Photographie du lieu.",
  },
  askia: {
    src: "/media/askia.jpg",
    alt: "Tombeau des Askia à Gao",
    credit: "Taguelmoust",
    license: "CC BY-SA 3.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Askia.jpg",
    caption: "Tombeau des Askia, Gao. Photographie du monument.",
  },
  nairobi: {
    src: "/media/nairobi.jpg",
    alt: "Vue de Nairobi",
    credit: "Waceke kamau",
    license: "CC BY-SA 4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Nairobi_skyline.jpg",
    caption: "Photographie de Nairobi. Image de contexte, pas d’un événement daté.",
  },
  lagos: {
    src: "/media/lagos.jpg",
    alt: "Skyline de Lagos",
    credit: "Clara Sanchiz",
    license: "CC BY-SA 2.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Lagos_skyline.jpg",
    caption: "Photographie de Lagos. Image de contexte urbain.",
  },
  makola: {
    src: "/media/makola.jpg",
    alt: "Étal de fruits et de bijoux au marché de Makola, Accra",
    credit: "Benggriff",
    license: "CC BY-SA 3.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Jewelry_and_Fruit,_Makola_Market,_Accra,_Ghana.JPG",
    caption:
      "Marché de Makola, Accra. Photographie de lieu : elle ne documente pas les ventes de décembre 2026.",
  },
  kingston: {
    src: "/media/kingston.jpg",
    alt: "Waterfront de Kingston, Jamaïque",
    credit: "Tillon Aniel",
    license: "CC BY-SA 3.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:View_of_the_Kingston_Waterfront.jpg",
    caption: "Kingston, Jamaïque. Photographie de lieu.",
  },
  montego: {
    src: "/media/montego-bay.jpg",
    alt: "Montego Bay, Jamaïque",
    credit: "Don Ramey Logan",
    license: "CC BY-SA 3.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Montego_Bay_Photo_Don_Ramey_Logan.jpg",
    caption:
      "Montego Bay. Photographie de lieu : elle ne montre pas la reprise touristique de décembre 2026.",
  },
} as const satisfies Record<string, CreditedPhoto>;

export function photoCreditLine(photo: CreditedPhoto): string {
  return `${photo.credit} · ${photo.license}`;
}
