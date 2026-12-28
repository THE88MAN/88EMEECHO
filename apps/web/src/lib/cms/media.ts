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
  souleymaneCisse: {
    src: "/media/souleymane-cisse.jpg",
    alt: "Portrait du cinéaste Souleymane Cissé",
    credit: "Magicwindowz",
    license: "CC BY-SA 4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Ciss%C3%A9_2018.jpg",
    caption:
      "Souleymane Cissé, photographié en 2018. Portrait du réalisateur : ce n’est ni une affiche ni un photogramme de Yeelen.",
  },
  euzhanPalcy: {
    src: "/media/euzhan-palcy.jpg",
    alt: "Portrait d’Euzhan Palcy",
    credit: "Harald Krichel",
    license: "CC BY-SA 3.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Euzhan_Palcy-66418.jpg",
    caption:
      "Euzhan Palcy. Portrait de la réalisatrice : ce n’est ni une affiche ni un photogramme de La Rue Cases-Nègres.",
  },
  matiDiop: {
    src: "/media/mati-diop.jpg",
    alt: "Mati Diop à la Berlinale 2024",
    credit: "Elena Ternovaja",
    license: "CC BY-SA 3.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Mati_Diop_at_Berlinale_2024-1.jpg",
    caption:
      "Mati Diop à la Berlinale 2024. Portrait de la réalisatrice : ce n’est ni une affiche ni un photogramme d’Atlantique.",
  },
  wanuriKahiu: {
    src: "/media/wanuri-kahiu.jpg",
    alt: "Wanuri Kahiu au Festival de Sundance 2025",
    credit: "Bryan Berlin",
    license: "CC BY-SA 4.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Wanuri_Kahiu_at_the_2025_Sundance_Film_Festival.jpg",
    caption:
      "Wanuri Kahiu au Festival de Sundance 2025. Portrait de la réalisatrice : ce n’est ni une affiche ni un photogramme de Rafiki.",
  },
  sissako: {
    src: "/media/sissako.jpg",
    alt: "Abderrahmane Sissako à la cérémonie des César 2016",
    credit: "Georges Biard",
    license: "CC BY-SA 3.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Abderrahmane_Sissako_C%C3%A9sar_2016.jpg",
    caption:
      "Abderrahmane Sissako aux César 2016. Portrait du réalisateur : ce n’est ni une affiche ni un photogramme de Bamako.",
  },
  raoulPeck: {
    src: "/media/raoul-peck.jpg",
    alt: "Raoul Peck lors d’une conférence à Francfort en 2014",
    credit: "Jojona",
    license: "CC BY-SA 3.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Raoul_Peck_(2014).jpg",
    caption:
      "Raoul Peck à Francfort, 2014. Portrait du réalisateur : ce n’est ni une affiche ni un photogramme de I Am Not Your Negro.",
  },
  dakarCorniche: {
    src: "/media/dakar-corniche.jpg",
    alt: "Corniche Est et lagon à Dakar",
    credit: "Ibfal",
    license: "CC BY-SA 4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Corniche_Est_Dakar_Lagon.jpg",
    caption:
      "Corniche Est, Dakar. Photographie de lieu au Sénégal : ce n’est ni une affiche ni un photogramme du film.",
  },
  dakarCornicheEst: {
    src: "/media/dakar-corniche-est.jpg",
    alt: "Vue depuis la route de la Corniche Est à Dakar",
    credit: "jbdodane",
    license: "CC BY 2.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:20130502-IMG_2224_(8750139759).jpg",
    caption:
      "Corniche Est, Dakar, vue vers l’Hôpital Principal. Photographie de lieu au Sénégal : ce n’est ni une affiche ni un photogramme du film.",
  },
  goreeIsland: {
    src: "/media/goree-island.jpg",
    alt: "Île de Gorée, Sénégal",
    credit: "Adjoajo",
    license: "CC BY-SA 4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Goree_Island_2.jpg",
    caption:
      "Île de Gorée, Sénégal. Photographie de lieu : ce n’est ni une affiche ni un photogramme du film.",
  },
  dakarGoreeSunset: {
    src: "/media/dakar-goree-sunset.jpg",
    alt: "Coucher de soleil sur Dakar vu depuis Gorée",
    credit: "Fawaz.tairou",
    license: "CC BY 4.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Gor%C3%A9e_2024_-_coucher_de_soleil_sur_Dakar_-_25.jpg",
    caption:
      "Dakar vu depuis Gorée, 2024. Photographie de lieu au Sénégal : ce n’est ni une affiche ni un photogramme du film.",
  },
  ouagaFespaco: {
    src: "/media/ouaga-fespaco.jpg",
    alt: "Rue des étoiles sur l’avenue Kwame Nkrumah à Ouagadougou, pendant le FESPACO",
    credit: "Yendifa",
    license: "CC0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:29_%C3%A9dition_du_FESPACO.jpg",
    caption:
      "Avenue Kwame Nkrumah, Ouagadougou, pendant le FESPACO. Photographie de lieu au Burkina Faso : ce n’est ni une affiche ni un photogramme du film.",
  },
  capeCoastCastle: {
    src: "/media/cape-coast-castle.jpg",
    alt: "Cape Coast Castle, Ghana",
    credit: "Matti Blume",
    license: "CC BY-SA 4.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Castle,_Cape_Coast_(P1100223).jpg",
    caption:
      "Cape Coast Castle, Ghana. Photographie de lieu liée à la mémoire de la traite : ce n’est ni une affiche ni un photogramme de Sankofa.",
  },
  martiniqueStJames: {
    src: "/media/martinique-st-james.jpg",
    alt: "Plantation St. James en Martinique",
    credit: "J. Depaz",
    license: "Public domain",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:J._Depaz_-_Plantation_St._James,_Martinique_5610827445.jpg",
    caption:
      "Plantation St. James, Martinique. Photographie ancienne de lieu : ce n’est ni une affiche ni un photogramme de La Rue Cases-Nègres.",
  },
  bamako: {
    src: "/media/bamako.jpg",
    alt: "Vue de Bamako en 2004",
    credit: "Syced",
    license: "CC0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:2004_June_23,_Bamako_2.jpg",
    caption:
      "Bamako, 2004. Photographie de lieu : ce n’est ni une affiche ni un photogramme du film.",
  },
} as const satisfies Record<string, CreditedPhoto>;

export function photoCreditLine(photo: CreditedPhoto): string {
  return `${photo.credit} · ${photo.license}`;
}
