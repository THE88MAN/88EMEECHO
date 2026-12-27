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
  accraCentral: {
    src: "/media/accra-central-business-district.jpg",
    alt: "Rue commerçante du quartier central des affaires d’Accra",
    credit: "Fquasie",
    license: "CC BY-SA 4.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Accra_Central_Business_District.jpg",
    caption:
      "Quartier central des affaires d’Accra. Photographie de lieu : la source parle des marchés du centre d’Accra sans nommer un marché. Cette image ne documente pas les ventes de décembre 2026.",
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
  sangster: {
    src: "/media/sangster-airport.jpg",
    alt: "Façade de l’aéroport international Sangster, Montego Bay",
    credit: "Cuban Boy",
    license: "CC0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Sangster_International_Airport.jpg",
    caption:
      "Aéroport international Sangster, Montego Bay, photographié en mars 2024. Photographie de lieu : elle ne montre pas les vols du samedi cité par le Gleaner.",
  },
  jubileeHouse: {
    src: "/media/jubilee-house-accra.jpg",
    alt: "Golden Jubilee House, résidence présidentielle à Accra",
    credit: "Jessica Gardner",
    license: "CC BY 2.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Golden_Jubilee_House.jpg",
    caption:
      "Golden Jubilee House, Accra. Photographie de lieu : elle ne montre pas le message de Noël de décembre 2026.",
  },
  accraKumasi: {
    src: "/media/accra-kumasi-road.jpg",
    alt: "Route Accra-Kumasi, près de Nsawam",
    credit: "TheTrueBrightlence",
    license: "CC0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Accra_To_Kumasi_Road.jpg",
    caption:
      "Route Accra-Kumasi, près de Nsawam. Photographie de lieu : elle ne documente pas la visite de chantier du 22 décembre 2026.",
  },
  nigeriaPhc: {
    src: "/media/phc-zhewu-nasarawa.jpg",
    alt: "Centre de santé primaire de Zhewu, collectivité de Karu, État de Nasarawa",
    credit: "HarunaSylvester",
    license: "CC BY-SA 4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:A_primary_Health_centre.jpg",
    caption:
      "Centre de santé primaire de Zhewu, Karu, État de Nasarawa. Photographie de sujet : l’article ne parle pas de ce centre, et l’image ne montre pas le scorecard ni un décaissement de 2025.",
  },
  windhoek: {
    src: "/media/windhoek-independence.jpg",
    alt: "Independence Avenue, Windhoek",
    credit: "Stefan Magdalinski",
    license: "CC BY-SA 2.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Independence_Avenue_Windhoek_Namibia.jpg",
    caption:
      "Independence Avenue, Windhoek. Photographie de lieu : le texte porte sur l’économie namibienne et ne décrit pas cette avenue.",
  },
  namibiaCattle: {
    src: "/media/namibia-cattle.jpg",
    alt: "Bovins sur une ferme du centre de la Namibie",
    credit: "Tim Brunauer / GIZ",
    license: "CC BY-SA 4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Cattle_on_a_farm_in_Namibia.jpg",
    caption:
      "Élevage sur une ferme du centre de la Namibie. Photographie de sujet : elle ne montre pas les dossiers Agribank de 2026.",
  },
  springbok: {
    src: "/media/springbok-namakwa.jpg",
    alt: "Vue de Springbok, district de Namakwa, Northern Cape",
    credit: "South African Tourism",
    license: "CC BY 2.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Aerial_view_of_Springbok,_Northern_Cape_(6252668155).jpg",
    caption:
      "Springbok, district de Namakwa, Northern Cape. Photographie de lieu : le bulletin cité nomme le Namakwa parmi les zones de forte chaleur. Cette image ne montre pas le temps de Noël 2026.",
  },
  spanishTown: {
    src: "/media/spanish-town.jpg",
    alt: "Rue et maisons à Spanish Town, Jamaïque",
    credit: "James Willamor",
    license: "CC BY-SA 2.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Spanish_Town,_Jamaica_Architecture_2003.jpg",
    caption:
      "Spanish Town, chef-lieu de la paroisse de St Catherine. Photographie de lieu : la source nomme une maison familiale à St Catherine, pas cette rue. L’image ne montre pas les familles citées.",
  },
  ghanaSheep: {
    src: "/media/ghana-sheep.jpg",
    alt: "Moutons en élevage extensif dans le nord du Ghana",
    credit: "Ibn Shiraz",
    license: "CC BY-SA 4.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Extensive_Care_Sheep_in_Northern_Ghana.jpg",
    caption:
      "Moutons dans le nord du Ghana, photographiés en 2015. Photographie de sujet : elle ne montre pas le marché d’Avenor ni les ventes de décembre 2026.",
  },
  makolaEntrance: {
    src: "/media/makola-entrance.jpg",
    alt: "Entrée du marché de Makola, Accra",
    credit: "Benggriff",
    license: "CC BY-SA 3.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Makola_Market_Entrance,_Accra,_Ghana.JPG",
    caption:
      "Entrée du marché de Makola, Accra, photographiée en 2013. Photographie de lieu : le reportage parle des marchés du centre d’Accra sans nommer Makola. L’image ne documente pas les ventes de décembre 2026.",
  },
  nimaHighway: {
    src: "/media/nima-highway.jpg",
    alt: "Circulation sur la voie de Nima, à Accra",
    credit: "finnish eye",
    license: "CC BY-SA 2.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Nima_highway,_Accra,_Ghana.jpg",
    caption:
      "Voie de Nima, Accra, photographiée en 2005. Photographie de lieu : elle ne montre pas les départs de Noël 2026 ni un accident.",
  },
  accraKumasiLindaDor: {
    src: "/media/accra-kumasi-lindador.jpg",
    alt: "Aire de repos Linda Dor sur l’axe Accra-Kumasi",
    credit: "Harunaamadu95",
    license: "CC BY-SA 4.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Linda_Dor_on_Accra_to_Kumasi_highway_in_Ghana.jpg",
    caption:
      "Aire de repos Linda Dor, sur l’axe Accra-Kumasi, photographiée en 2023. Photographie de lieu : elle ne montre pas les chantiers de contournement visités le 22 décembre 2026.",
  },
} as const satisfies Record<string, CreditedPhoto>;

export function photoCreditLine(photo: CreditedPhoto): string {
  return `${photo.credit} · ${photo.license}`;
}
