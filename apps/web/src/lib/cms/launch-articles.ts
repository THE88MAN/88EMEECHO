/**
 * Textes de lancement rédigés à partir de sources consultées le 24 décembre 2026.
 * Signature rédactionnelle. Aucun article n’est signé du directeur.
 */

import { PHOTOS, type CreditedPhoto } from "./media";
import type { CmsArticle, ContentLabel, GeoRegion, RubricSlug } from "./types";

const PUBLISHED = "2026-12-24T04:00:00Z";

function article(input: {
  id: string;
  slug: string;
  title: string;
  dek: string;
  body: string;
  rubricSlug: RubricSlug;
  contentLabel: ContentLabel;
  sourceIds: string[];
  photo?: CreditedPhoto | null;
  illustration?: { src: string; alt: string; caption: string };
  illustrationNote?: string;
  country: string;
  region: GeoRegion;
  sourceDate: string;
  une?: boolean;
}): CmsArticle {
  const words = input.body.split(/\s+/).filter(Boolean).length;
  return {
    id: input.id,
    slug: input.slug,
    title: input.title,
    dek: input.dek,
    body: input.body,
    rubricSlug: input.rubricSlug,
    status: "PUBLIE",
    contentLabel: input.contentLabel,
    readingTimeMin: Math.max(2, Math.round(words / 180)),
    authorName: "Rédaction",
    sourceIds: input.sourceIds,
    publishedAt: PUBLISHED,
    updatedAt: PUBLISHED,
    une: input.une,
    coverKind: input.photo ? "archive" : "illustration",
    coverSrc: input.photo?.src ?? input.illustration?.src ?? null,
    coverAlt: input.photo?.alt ?? input.illustration?.alt ?? null,
    coverCredit: input.photo
      ? `${input.photo.credit} · ${input.photo.license}`
      : null,
    coverCaption:
      input.photo?.caption ??
      input.illustration?.caption ??
      input.illustrationNote ??
      null,
    coverLicense: input.photo?.license ?? null,
    coverSourceUrl: input.photo?.sourceUrl ?? null,
    country: input.country,
    region: input.region,
    sourceDate: input.sourceDate,
    institutional: false,
    isDemo: false,
  };
}

export const launchArticles: CmsArticle[] = [
  article({
    id: "news-ghana-route-noel",
    slug: "ghana-mahama-appelle-les-conducteurs-a-la-prudence-pour-noel",
    title: "Au Ghana, le président Mahama demande aux conducteurs de protéger les vies pendant les départs de Noël",
    dek: "Lors du service présidentiel des neuf leçons et cantiques à Accra, John Dramani Mahama a lié son message de Noël à la sécurité routière. Graphic Online rapporte 2 555 morts sur les routes entre janvier et novembre 2026.",
    rubricSlug: "actualites",
    contentLabel: "information_contemporaine_verifiee",
    sourceIds: ["src-graphic"],
    photo: PHOTOS.jubileeHouse,
    country: "Ghana",
    region: "afrique",
    sourceDate: "2026-12-23",
    une: true,
    body: `## Contexte

À quelques jours de Noël, les départs vers les villes d’origine concentrent une partie de la circulation ghanéenne. Le mardi 22 décembre 2026, le président John Dramani Mahama a prononcé son message de Noël lors du Presidential Festival of Nine Lessons and Carols, sur le parvis de la présidence à Accra. Graphic Online en a rendu compte le 23 décembre.

## Faits établis

Selon cet article, le président a demandé aux conducteurs de faire preuve de retenue, de respecter le code de la route et d’éviter la vitesse pendant les fêtes, afin de prévenir des morts et des blessures évitables. Le journal écrit que des chiffres officiels font état de 2 555 personnes mortes dans des accidents de la route entre janvier et novembre 2026. Il cite l’appel présidentiel adressé aux conducteurs qui transporteront des familles : « Please, please, please, those drivers who drive recklessly and speed and kill people’s children, I am appealing to you! »

Un article antérieur du même journal, daté du 22 décembre, rapportait déjà un avertissement de Mahama contre les excès de vitesse avant les voyages de fête. Les deux textes se recoupent sur le moment et sur le destinataire de l’appel. Ils ne donnent pas, dans les passages consultés, le détail de l’autorité qui a publié le bilan des onze premiers mois.

## Enjeux

La sécurité routière est ici un fait de vie quotidienne, pas un récit de crise générale. L’enjeu immédiat est le trajet des familles pendant la semaine de Noël. L’enjeu public est la répétition d’un appel présidentiel alors que le journal présente un bilan déjà élevé avant même la fin de l’année.

## Incertitudes

Le chiffre de 2 555 morts est repris par Graphic Online comme un chiffre officiel. Cette rédaction n’a pas consulté le bulletin de l’autorité routière elle-même. Le texte ne précise pas non plus combien de ces morts concernent la seule période des fêtes. Aucune causalité n’est établie ici entre le message présidentiel et une baisse ultérieure des accidents : les départs venaient tout juste de commencer.

## Sources

Graphic Online, « President Mahama appeals to drivers to protect lives during Christmas travels », 23 décembre 2026. https://www.graphic.com.gh/news/general-news/president-mahama-appeals-to-drivers-to-protect-lives-during-christmas-travels.html

Graphic Online, « No need for overspeeding: Mahama's Christmas warning to drivers », 22 décembre 2026. https://www.graphic.com.gh/news/general-news/take-them-in-one-piece-mahamas-christmas-warning-to-speeding-drivers-ahead-of-festive-travel.html`,
  }),
  article({
    id: "news-ghana-marches",
    slug: "accra-les-marches-de-noel-sous-le-poids-des-prix",
    title: "À Accra, les marchés de Noël avancent au ralenti sous le poids des prix",
    dek: "Une équipe de Daily Graphic a constaté, dans le centre d’Accra, des ventes jugées plus faibles que l’an dernier. Commerçants et acheteurs décrivent des budgets trop justes, sans que le journal publie un indice national.",
    rubricSlug: "actualites",
    contentLabel: "information_contemporaine_verifiee",
    sourceIds: ["src-graphic"],
    photo: PHOTOS.accraCentral,
    country: "Ghana",
    region: "afrique",
    sourceDate: "2026-12-23",
    body: `## Contexte

Les marchés du centre d’Accra sont un lieu ordinaire de l’économie urbaine ghanéenne. À l’approche de Noël, Graphic Online a publié un reportage de terrain sur les achats de fête. Le texte consulté ne porte pas, dans l’extrait lu, une date distincte de sa mise en ligne récente sur le site du journal.

## Faits établis

Le journal écrit que les achats habituels de fin d’année sont assombris par de mauvaises ventes, des hausses de prix et des budgets serrés. Des commerçants du centre-ville disent que le marché de Noël de cette année est en retrait par rapport à l’an dernier, avec des ventes quotidiennes en baisse. Des vendeurs de vêtements affirment que des clients demandent les prix puis s’en vont. Des vendeurs de nourriture disent réduire les quantités préparées. Des acheteurs disent que l’argent prévu ne suffit plus et qu’ils abandonnent certains articles ou cherchent un complément.

L’équipe de Daily Graphic présente ces observations comme le résultat d’une visite, pas comme une enquête statistique nationale.

## Enjeux

Le sujet touche le pouvoir d’achat des ménages et le revenu des commerçants pendant une période où beaucoup de familles comptent sur ces échanges. Il ne réduit pas Accra à une crise : il décrit un moment commercial précis, avec des paroles de vendeurs et d’acheteurs rapportées par le journal.

## Incertitudes

Aucun pourcentage de baisse des ventes n’est donné dans les paragraphes consultés. Les propos restent ceux de personnes rencontrées par le journal. On ne peut pas en déduire l’état de tous les marchés du Ghana, ni une cause unique de la hausse des prix.

## Sources

Graphic Online, « Shoppers crowd Accra Central markets ». https://www.graphic.com.gh/news/general-news/ghana-news-shoppers-crowd-accra-central-markets.html

## Lecture éditoriale

Ce texte est une information contemporaine vérifiée à partir de la source citée, pas une opinion du directeur. Les chiffres, noms et dates repris ici sont ceux que la source publie. Lorsqu’un détail manque — auteur institutionnel du chiffre, texte intégral, ou confirmation par une deuxième source interne — il est laissé ouvert plutôt que complété. La photographie associée, lorsqu’elle existe, est une image de lieu créditée : elle ne prouve pas l’événement raconté. La publication reste en français, même lorsque la source a été lue en anglais.
`,
  }),
  article({
    id: "news-ghana-betail",
    slug: "accra-les-ventes-de-betail-reprennent-avant-noel",
    title: "À Accra, les ventes de bétail reprennent avant Noël, avec des prix encore disputés",
    dek: "Au marché d’Avenor, Graphic Online rapporte une fréquentation plus forte des ménages qui préparent les fêtes. Les vendeurs ne s’accordent pas tous sur le sens des prix.",
    rubricSlug: "actualites",
    contentLabel: "information_contemporaine_verifiee",
    sourceIds: ["src-graphic"],
    illustration: {
      src: "/media/avenor-betail-illustration.jpg",
      alt: "Illustration éditoriale de chèvres et de moutons",
      caption:
        "Illustration éditoriale, pas une photographie du lieu ni de l’événement.",
    },
    country: "Ghana",
    region: "afrique",
    sourceDate: "2026-12-23",
    body: `## Contexte

La vente de chèvres et de moutons fait partie des préparatifs de Noël dans de nombreux foyers ghanéens. Graphic Online a publié un reportage après une visite au marché de bétail d’Avenor, dans la capitale.

## Faits établis

Le journal écrit que les ventes ont pris de l’élan à l’approche des fêtes, et que vendeurs et bouchers font état d’une clientèle plus nombreuse. Les prix varient selon la taille et le type d’animal. Certains commerçants disent que les prix ont baissé par rapport aux années précédentes ; d’autres disent qu’ils ont légèrement monté ces derniers jours avec la demande.

Un vendeur, Seidu Bobobo, est cité : les petites bêtes se vendaient autour de 1 200 cedis, les plus grandes à partir d’environ 2 500 cedis. Il dit aussi que les ventes se sont nettement améliorées pendant la saison, avec des clients plus fréquents que les mois précédents.

## Enjeux

Ce marché montre une économie festive concrète : pouvoir d’achat, prix alimentaires, travail des vendeurs. Il complète, sans le contredire mécaniquement, le reportage du même journal sur les marchés du centre-ville, où d’autres commerçants décrivent des ventes difficiles. Les deux textes parlent de lieux et de produits différents.

## Incertitudes

Les montants cités sont ceux d’un vendeur, pas une mercuriale officielle. Le reportage ne donne pas le nombre d’animaux vendus. La date exacte de la visite n’apparaît pas dans les paragraphes consultés ; l’article était visible sur Graphic Online le 24 décembre 2026.

## Sources

Graphic Online, « Livestock sales pick up ahead of Christmas ». https://www.graphic.com.gh/news/general-news/ghana-news-livestock-sales-pick-up-ahead-of-christmas.html

## Lecture éditoriale

Ce texte est une information contemporaine vérifiée à partir de la source citée, pas une opinion du directeur. Les chiffres, noms et dates repris ici sont ceux que la source publie. Lorsqu’un détail manque — auteur institutionnel du chiffre, texte intégral, ou confirmation par une deuxième source interne — il est laissé ouvert plutôt que complété. La photographie associée, lorsqu’elle existe, est une image de lieu créditée : elle ne prouve pas l’événement raconté. La publication reste en français, même lorsque la source a été lue en anglais.
`,
  }),
  article({
    id: "news-ghana-route-accra-kumasi",
    slug: "la-mise-en-deux-fois-deux-voies-accra-kumasi-avance-malgre-les-dettes",
    title: "La mise à deux fois deux voies Accra-Kumasi avance, malgré les dettes et les litiges",
    dek: "Après une visite de chantier le 22 décembre 2026, Graphic Online décrit des travaux encore en cours sur les contournements. Un élu d’opposition affirmait la veille que les chantiers étaient abandonnés.",
    rubricSlug: "actualites",
    contentLabel: "information_contemporaine_verifiee",
    sourceIds: ["src-graphic"],
    photo: PHOTOS.accraKumasi,
    country: "Ghana",
    region: "afrique",
    sourceDate: "2026-12-23",
    body: `## Contexte

La route Accra-Kumasi est un axe majeur du Ghana. Sa mise à deux fois deux voies fait l’objet d’un débat public sur les délais, les paiements aux entreprises et l’orpaillage illégal. Graphic Online a publié le compte rendu d’une visite de journalistes le mardi 22 décembre 2026.

## Faits établis

Le journal écrit que les travaux progressent et que des entreprises restent prudemment optimistes quant à l’échéance de décembre 2027, malgré le financement, les indemnisations et l’orpaillage. La visite a eu lieu le lendemain d’une conférence de presse de Kennedy Nyarko Osei, ranking member de la commission parlementaire des routes, qui accusait le gouvernement d’avoir abandonné le projet faute de paiement des entreprises.

Sur le lot 2, le contournement nord de Bunso-Osino, long de 11,6 kilomètres et réalisé par First Sky Limited, des ingénieurs estimaient l’avancement passé d’environ 65 % avant septembre 2026 à près de 70 %, avec du remblai et des dalots en cours. Le journal oppose cette observation à l’affirmation selon laquelle les quatre contournements étaient à l’arrêt.

## Enjeux

L’enjeu est double : la continuité d’un chantier d’infrastructure, et la crédibilité des chiffres de dette avancés dans le débat parlementaire. Le texte distingue l’accusation politique et ce que les journalistes disent avoir vu sur le terrain.

## Incertitudes

Les pourcentages d’avancement cités viennent des ingénieurs rencontrés, pas d’un procès-verbal public consulté ici. Les montants de créances attribués à l’élu n’ont pas été recoupés auprès du ministère dans le cadre de cet article. Le rythme des travaux reste, selon le journal lui-même, un sujet de préoccupation.

## Sources

Graphic Online, « Accra-Kumasi dualisation advances despite funding, compensation and galamsey hurdles ». https://www.graphic.com.gh/news/general-news/accra-kumasi-dualisation-advances-despite-funding-compensation-and-galamsey-hurdles.html

## Lecture éditoriale

Ce texte est une information contemporaine vérifiée à partir de la source citée, pas une opinion du directeur. Les chiffres, noms et dates repris ici sont ceux que la source publie. Lorsqu’un détail manque — auteur institutionnel du chiffre, texte intégral, ou confirmation par une deuxième source interne — il est laissé ouvert plutôt que complété. La photographie associée, lorsqu’elle existe, est une image de lieu créditée : elle ne prouve pas l’événement raconté. La publication reste en français, même lorsque la source a été lue en anglais.
`,
  }),
  article({
    id: "news-nigeria-fonds-sante",
    slug: "nigeria-seulement-28-pour-cent-du-fonds-de-sante-de-base-liberes-en-2025",
    title: "Nigeria : seulement 28,09 % du fonds de santé de base auraient été libérés en 2025",
    dek: "Un scorecard publié le 23 décembre 2026 par Africa Health Budget Network, relayé par Premium Times, indique que 83,73 milliards de nairas ont été décaissés sur 298,04 milliards alloués au BHCPF.",
    rubricSlug: "actualites",
    contentLabel: "information_contemporaine_verifiee",
    sourceIds: ["src-premium-times"],
    photo: PHOTOS.nigeriaPhc,
    country: "Nigeria",
    region: "afrique",
    sourceDate: "2026-12-23",
    body: `## Contexte

Le Basic Health Care Provision Fund est un instrument budgétaire nigérian destiné aux soins de santé de base. Le 23 décembre 2026, Premium Times a rendu compte d’un scorecard 2025 sur les budgets de santé reproductive, maternelle, néonatale, infantile, adolescente et des personnes âgées, ainsi que la nutrition.

## Faits établis

Selon Premium Times, le document a été publié le mercredi par Africa Health Budget Network. Il indique que seuls 28,09 % des fonds alloués au BHCPF en 2025 ont été libérés, soit 83,73 milliards de nairas sur 298,04 milliards. Le même article indique que seuls 21 % des 231 milliards de nairas alloués à la vaccination auraient été libérés. Le scorecard, élaboré avec des organisations de la société civile et d’autres partenaires, examine la période 2023-2025 sous trois angles : gouvernance, allocation et décaissement, redevabilité.

## Enjeux

L’écart entre une ligne budgétaire votée et l’argent effectivement libéré touche l’accès aux soins, y compris la vaccination. Le sujet est institutionnel et sanitaire. Il ne dit pas, à lui seul, l’état de tous les hôpitaux du pays.

## Incertitudes

Les pourcentages sont ceux du scorecard tels que rapportés par Premium Times. Cette rédaction n’a pas recalculé les décaissements à partir des documents du Trésor. Le mot « reportedly » employé par le journal pour la vaccination signale lui-même une prudence sur ce second chiffre. Le scorecard porte sur 2025, alors que l’article paraît en décembre 2026 : il s’agit d’un bilan publié, pas d’un décaissement du jour.

## Sources

Premium Times, « Nigeria released only 28% of health fund allocation in 2025, scorecard reveals », 23 décembre 2026. https://www.premiumtimesng.com/health/health-news/934453-nigeria-released-only-28-of-health-fund-allocation-in-2025-scorecard-reveals.html

## Lecture éditoriale

Ce texte est une information contemporaine vérifiée à partir de la source citée, pas une opinion du directeur. Les chiffres, noms et dates repris ici sont ceux que la source publie. Lorsqu’un détail manque — auteur institutionnel du chiffre, texte intégral, ou confirmation par une deuxième source interne — il est laissé ouvert plutôt que complété. La photographie associée, lorsqu’elle existe, est une image de lieu créditée : elle ne prouve pas l’événement raconté. La publication reste en français, même lorsque la source a été lue en anglais.
`,
  }),
  article({
    id: "news-namibie-perspectives",
    slug: "namibie-une-croissance-attendue-vers-2-6-pour-cent-en-2027",
    title: "Namibie : une croissance d’environ 2,6 % attendue en 2027, sans promesse d’emplois immédiats",
    dek: "The Namibian publie une note de perspectives pour 2027. La reprise y est liée aux mines, à la construction et à la consommation, et reste exposée aux prix des matières premières, à la fièvre aphteuse et au climat.",
    rubricSlug: "actualites",
    contentLabel: "analyse_geopolitique",
    sourceIds: ["src-namibian"],
    photo: PHOTOS.windhoek,
    country: "Namibie",
    region: "afrique",
    sourceDate: "2026-12-23",
    body: `## Contexte

Le 23 décembre 2026, The Namibian a publié un texte intitulé « Namibia Economic Outlook 2027 ». Il s’agit d’une lecture de perspectives, pas d’un communiqué du bureau national de statistique reproduit ici.

## Faits établis

Le texte affirme que l’économie devrait croître d’environ 2,6 % en 2027, après une année 2026 plus faible que prévu. Il attribue ce soutien à la production d’uranium et d’or, à l’investissement minier, à la construction, à l’agriculture et à une amélioration graduelle de la consommation intérieure. Il cite aussi des vulnérabilités : prix internationaux des matières premières, tensions géopolitiques, coûts de l’énergie, fièvre aphteuse, et un risque climatique lié à un El Niño projeté.

Le même texte distingue les découvertes pétrolières et gazières, ainsi que l’hydrogène vert, des bénéfices économiques immédiats : viabilité commerciale, décisions d’investissement et mise en œuvre prendraient du temps. Il pose comme défi central la traduction d’une croissance modeste en emplois, revenus et niveau de vie.

## Enjeux

La Namibie est ici regardée par son économie productive et par les limites de cette économie, pas par un récit unique de pénurie. La question ouverte est celle de l’emploi, explicitement posée par le journal.

## Incertitudes

Le chiffre de 2,6 % est une prévision rapportée par The Namibian. L’article consulté ne nomme pas, dans les premiers paragraphes, l’institution auteure de la prévision. Cette rédaction ne transforme donc pas ce chiffre en statistique officielle. La photographie associée montre Independence Avenue à Windhoek : c’est une image de lieu, pas la preuve de la prévision.

## Sources

The Namibian, « Namibia Economic Outlook 2027 », 23 décembre 2026. https://www.namibian.com.na/namibia-economic-outlook-2027/

## Lecture éditoriale

Ce texte est une information contemporaine vérifiée à partir de la source citée, pas une opinion du directeur. Les chiffres, noms et dates repris ici sont ceux que la source publie. Lorsqu’un détail manque — auteur institutionnel du chiffre, texte intégral, ou confirmation par une deuxième source interne — il est laissé ouvert plutôt que complété. La photographie associée, lorsqu’elle existe, est une image de lieu créditée : elle ne prouve pas l’événement raconté. La publication reste en français, même lorsque la source a été lue en anglais.
`,
  }),
  article({
    id: "news-namibie-agribank",
    slug: "namibie-la-demande-de-credit-agricole-augmente-en-2026",
    title: "Namibie : Agribank dit que la demande de crédit agricole a plus que doublé en 2026",
    dek: "Dans un texte publié par The Namibian, la banque agricole décrit 463 demandes, contre un niveau plus de deux fois inférieur l’année précédente, dans un contexte de sécheresse, de coûts et de fièvre aphteuse.",
    rubricSlug: "actualites",
    contentLabel: "information_contemporaine_verifiee",
    sourceIds: ["src-namibian"],
    photo: PHOTOS.namibiaCattle,
    country: "Namibie",
    region: "afrique",
    sourceDate: "2026-12-23",
    body: `## Contexte

L’agriculture namibienne dépend du climat, du prix des intrants et de l’accès au crédit. The Namibian a publié le 23 décembre 2026 un texte sur la demande de financement agricole en 2026, rédigé du point de vue d’Agribank.

## Faits établis

Le texte indique que les demandes de financement ont plus que doublé pour atteindre 463 par rapport à l’année précédente. Il attribue cette hausse à des dispositifs ciblés, notamment le National Youth Development Fund, des financements adossés au salaire et des initiatives Agriwomen, sur l’élevage, la volaille, les cultures de saison, l’agroalimentaire et l’irrigation.

Il décrit aussi les difficultés de l’année : hausse du carburant, coût des intrants, sécheresse et variabilité climatique. La fièvre aphteuse aurait encore perturbé l’élevage, le commerce et l’accès aux marchés. L’accès à un financement abordable resterait une contrainte, surtout pour les petits exploitants et les agriculteurs émergents.

## Enjeux

Le crédit agricole est un outil de production, pas seulement un indicateur de détresse. La hausse des demandes peut signaler un besoin non satisfait autant qu’une ouverture de nouveaux guichets. Le texte lui-même présente les deux dimensions : diversification de la banque, et pression sur les exploitations.

## Incertitudes

Les chiffres viennent d’Agribank, via The Namibian. Ils ne mesurent pas le crédit accordé par l’ensemble des banques namibiennes. Le texte ne donne pas, dans les passages consultés, le montant total prêté. La photographie associée montre un élevage dans le centre de la Namibie : c’est une image de sujet, pas un dossier de crédit de 2026.

## Sources

The Namibian, « Demand for agricultural financing grows in 2026 », 23 décembre 2026. https://www.namibian.com.na/demand-for-agricultural-financing-grows-in-2026/

## Lecture éditoriale

Ce texte est une information contemporaine vérifiée à partir de la source citée, pas une opinion du directeur. Les chiffres, noms et dates repris ici sont ceux que la source publie. Lorsqu’un détail manque — auteur institutionnel du chiffre, texte intégral, ou confirmation par une deuxième source interne — il est laissé ouvert plutôt que complété. La photographie associée, lorsqu’elle existe, est une image de lieu créditée : elle ne prouve pas l’événement raconté. La publication reste en français, même lorsque la source a été lue en anglais.
`,
  }),
  article({
    id: "news-jamaique-tourisme",
    slug: "jamaique-le-ministre-bartlett-anticipe-un-tourisme-au-dessus-du-niveau-d-avant-melissa",
    title: "Jamaïque : le ministre Bartlett prévoit un tourisme au-dessus du niveau d’avant l’ouragan Melissa",
    dek: "Au dîner de Noël de St James East Central, Edmund Bartlett a lié la reprise à l’aérien, à la réouverture d’hôtels et aux réservations. Le Gleaner rapporte 62 vols entrants à Montego Bay le samedi précédent.",
    rubricSlug: "actualites",
    contentLabel: "information_contemporaine_verifiee",
    sourceIds: ["src-gleaner"],
    photo: PHOTOS.sangster,
    country: "Jamaïque",
    region: "caraibes-antilles",
    sourceDate: "2026-12-23",
    body: `## Contexte

Le tourisme est un secteur d’emploi majeur en Jamaïque. L’ouragan Melissa a endommagé une partie de l’île. Le 23 décembre 2026, le Jamaica Gleaner a rendu compte des propos du ministre du tourisme Edmund Bartlett lors de la réouverture du SeaGarden Beach Resort et d’un dîner de circonscription.

## Faits établis

Le journal écrit que Bartlett s’attend à ce que le secteur dépasse en 2027 ses niveaux d’avant Melissa, grâce à l’augmentation des liaisons aériennes, à la réouverture d’hôtels et à des réservations anticipées solides. Il a dit que cette reprise devait rétablir des emplois et améliorer les conditions de vie de milliers de Jamaïcains qui dépendent du tourisme.

Selon Bartlett, cité par le Gleaner, l’aéroport international Sangster de Montego Bay a reçu 62 vols entrants le samedi, le plus haut niveau en une journée depuis l’ouragan. Il a estimé qu’environ 10 000 passagers étaient arrivés ce jour-là. Parmi les arrivées figurait le vol inaugural de Breeze Airways depuis Tampa, avec 127 passagers.

## Enjeux

La Caraïbe n’est pas seulement un lieu de dégâts. Ici, la nouvelle porte sur une reprise économique annoncée par un ministre, avec des chiffres de trafic aérien. L’enjeu est l’emploi local lié aux hôtels, aux transports et aux services.

## Incertitudes

Les chiffres de vols et de passagers sont ceux avancés par le ministre et rapportés par le journal. Cette rédaction ne les a pas recoupés auprès de l’aéroport. La prévision pour l’année suivante reste une anticipation politique, pas un résultat déjà constaté. La photographie de l’aéroport Sangster, prise en mars 2024, est une image de lieu, sans lien avec le samedi cité.

## Sources

Jamaica Gleaner, « Tourism bounces back - Bartlett predicts industry will surpass pre-Melissa performance next year », 23 décembre 2026. https://jamaica-gleaner.com/article/news/20261223/tourism-bounces-back-bartlett-predicts-industry-will-surpass-pre-melissa

## Lecture éditoriale

Ce texte est une information contemporaine vérifiée à partir de la source citée, pas une opinion du directeur. Les chiffres, noms et dates repris ici sont ceux que la source publie. Lorsqu’un détail manque — auteur institutionnel du chiffre, texte intégral, ou confirmation par une deuxième source interne — il est laissé ouvert plutôt que complété. La photographie associée, lorsqu’elle existe, est une image de lieu créditée : elle ne prouve pas l’événement raconté. La publication reste en français, même lorsque la source a été lue en anglais.
`,
  }),
  article({
    id: "news-jamaique-noel-diaspora",
    slug: "noel-jamaiquain-des-familles-a-l-etranger-refont-les-fetes-de-l-ile",
    title: "Noël jamaïcain : à l’étranger, des familles refont les fêtes de l’île",
    dek: "Le Jamaica Gleaner raconte comment des Jamaïcains installés hors de l’île recréent des repas et des habitudes de Noël, tout en manquant les réunions familiales restées au pays.",
    rubricSlug: "diasporas",
    contentLabel: "information_contemporaine_verifiee",
    sourceIds: ["src-gleaner"],
    photo: PHOTOS.spanishTown,
    country: "Jamaïque",
    region: "caraibes-antilles",
    sourceDate: "2026-12-23",
    body: `## Contexte

Les diasporas caribéennes ne sont pas un appendice de l’actualité insulaire. Le 23 décembre 2026, le Jamaica Gleaner a publié un article sur des Jamaïcains vivant à l’étranger qui cherchent à garder un Noël reconnaissable.

## Faits établis

Le journal ouvre sur Shandean Reid, partie vivre en Saskatchewan, au Canada, il y a cinq ans. Le texte dit que Noël est devenu plus silencieux pour elle, qu’elle s’est habituée au froid et construit une vie en Amérique du Nord, mais qu’elle regrette encore la fête familiale annuelle dans la maison familiale de St Catherine.

Le titre de l’article indique que des insulaires à l’étranger recréent des traditions familières tout en manquant les rassemblements restés en Jamaïque. Une partie du texte est réservée aux abonnés. Les faits retenus ici sont uniquement ceux lisibles sans contourner ce mur : le parcours de Shandean Reid, le lieu d’origine familiale, et le sujet annoncé par le journal.

## Enjeux

Ce récit parle de transmission, de cuisine, de calendrier familial et de distance. Il montre une diaspora active, qui maintient des formes culturelles, sans réduire la Jamaïque à l’exil ou à la pauvreté.

## Incertitudes

Faute d’accès au texte intégral, d’autres témoignages annoncés par l’article ne sont pas repris. Aucun chiffre de population diasporique n’est avancé. Aucune photographie des personnes citées n’accompagne ce texte. La photographie associée montre Spanish Town, dans la paroisse de St Catherine nommée par le journal : c’est une image de lieu, pas le portrait des familles.

## Sources

Jamaica Gleaner, « Keeping Christmas Jamaican - Islanders abroad recreate familiar traditions while missing family gatherings back home », 23 décembre 2026. https://jamaica-gleaner.com/article/news/20261223/keeping-christmas-jamaican-islanders-abroad-recreate-familiar-traditions

## Lecture éditoriale

Ce texte est une information contemporaine vérifiée à partir de la source citée, pas une opinion du directeur. Les chiffres, noms et dates repris ici sont ceux que la source publie. Lorsqu’un détail manque — auteur institutionnel du chiffre, texte intégral, ou confirmation par une deuxième source interne — il est laissé ouvert plutôt que complété. La photographie associée, lorsqu’elle existe, est une image de lieu créditée : elle ne prouve pas l’événement raconté. La publication reste en français, même lorsque la source a été lue en anglais.
`,
  }),
  article({
    id: "news-afrique-sud-meteo",
    slug: "afrique-du-sud-chaleur-a-l-ouest-et-orages-a-l-interieur-pour-noel",
    title: "Afrique du Sud : chaleur forte à l’ouest et orages à l’intérieur des terres pour Noël",
    dek: "Daily Maverick annonce, le 23 décembre 2026, une chaleur pouvant atteindre 40 °C dans l’intérieur occidental, tandis que des averses et des orages en voie d’atténuation restent présents à l’intérieur.",
    rubricSlug: "actualites",
    contentLabel: "information_contemporaine_verifiee",
    sourceIds: ["src-daily-maverick"],
    photo: PHOTOS.springbok,
    country: "Afrique du Sud",
    region: "afrique",
    sourceDate: "2026-12-23",
    body: `## Contexte

Le temps des fêtes organise déplacements, travail agricole et vie urbaine. Le 23 décembre 2026, Daily Maverick a publié une prévision de Noël pour l’Afrique du Sud.

## Faits établis

Le journal écrit que les Sud-Africains font face à une prévision contrastée : une chaleur extrême jusqu’à 40 °C dans l’intérieur occidental, et des orages et averses qui s’atténuent mais persistent à l’intérieur des terres. Le titre public de l’article demande s’il faudra des parapluies ou des pinces de braai, ce qui situe la prévision dans un usage quotidien des fêtes.

## Enjeux

Une prévision météorologique n’est pas un récit de catastrophe. Elle sert à lire les conditions concrètes d’un pays vaste, où l’ouest et l’intérieur ne connaissent pas le même temps le même jour. Elle rappelle aussi que la vie sud-africaine contemporaine comprend le climat ordinaire, les routes et les repas de fête.

## Incertitudes

Le chiffre de 40 °C est celui annoncé par Daily Maverick pour l’intérieur occidental. Cette rédaction n’a pas consulté le bulletin du service météorologique sud-africain. Une prévision peut être révisée. La photographie associée montre Springbok, dans le district de Namakwa nommé par le bulletin : c’est une image de lieu, pas le temps du jour de Noël.

## Sources

Daily Maverick, « FESTIVE FORECAST: Scorching heat in the west, thunderstorms inland — what to expect this Christmas », 23 décembre 2026. https://www.dailymaverick.co.za/article/2026-12-23-scorching-heat-in-the-west-thunderstorms-inland-what-to-expect-this-christmas/

## Lecture éditoriale

Ce texte est une information contemporaine vérifiée à partir de la source citée, pas une opinion du directeur. Les chiffres, noms et dates repris ici sont ceux que la source publie. Lorsqu’un détail manque — auteur institutionnel du chiffre, texte intégral, ou confirmation par une deuxième source interne — il est laissé ouvert plutôt que complété. La photographie associée, lorsqu’elle existe, est une image de lieu créditée : elle ne prouve pas l’événement raconté. La publication reste en français, même lorsque la source a été lue en anglais.
`,
  }),
  article({
    id: "hist-grand-zimbabwe",
    slug: "grand-zimbabwe-une-cite-de-pierre-entre-le-xie-et-le-xve-siecle",
    title: "Grand Zimbabwe, une cité de pierre entre le XIe et le XVe siècle",
    dek: "La fiche UNESCO décrit un ensemble d’environ 800 hectares, avec des ruines de colline, une grande enceinte et des ruines de vallée, construit entre 1100 et 1450.",
    rubricSlug: "histoire",
    contentLabel: "fait_historique_etabli",
    sourceIds: ["src-unesco-364"],
    photo: PHOTOS.greatZimbabwe,
    country: "Zimbabwe",
    region: "afrique",
    sourceDate: "1986",
    body: `## Ce que dit la fiche

Le bien « Great Zimbabwe National Monument » est inscrit au patrimoine mondial depuis 1986, au titre des critères (i), (iii) et (vi). La fiche le situe à environ 30 kilomètres de Masvingo, dans le lowveld, vers 1 100 mètres d’altitude. Elle indique une construction entre 1100 et 1450, sur près de 800 hectares, divisée en trois groupes : les ruines de la colline, la Grande Enceinte et les ruines de la vallée.

## Architecture et usage

Selon la même synthèse, les ruines de la colline forment une masse granitique habitée du XIe au XVe siècle. Des blocs de granite délimitent des enceintes accessibles par des passages étroits. Cette acropole est généralement considérée comme une cité royale. L’enceinte occidentale est pensée comme la résidence de chefs successifs. L’enceinte orientale, où six montants de stéatite surmontés d’oiseaux ont été trouvés, est considérée comme ayant eu un usage rituel.

La Grande Enceinte, de forme elliptique, se trouve au sud des collines et date du XIVe siècle. Elle est bâtie en blocs de granite taillés, posés en assises régulières, et contient des cases en daga, un espace communautaire et un passage vers une haute tour conique.

## Lecture

Grand Zimbabwe documente une architecture politique et urbaine africaine antérieure à la colonisation européenne. La fiche parle d’occupation, de résidence, de rituel et de construction savante de la pierre. Elle ne réduit pas le site à une énigme extérieure.

## Limites

Les attributions « résidence de chefs » et « usage rituel » sont celles de la synthèse UNESCO, formulées avec prudence. Les dates 1100-1450 sont celles de cette fiche. Une description Wikimedia du même site avance une fourchette plus large ; cet article retient la fiche d’inscription.

## Sources

UNESCO World Heritage Centre, Great Zimbabwe National Monument, https://whc.unesco.org/en/list/364. Synthèse consultée via une copie archivée de la fiche, le site ayant répondu par un contrôle d’accès lors de la vérification directe.`,
  }),
  article({
    id: "hist-tombeau-askia",
    slug: "le-tombeau-des-askia-a-gao-architecture-et-pouvoir-songhai",
    title: "Le tombeau des Askia à Gao, architecture de terre et mémoire de l’empire songhaï",
    dek: "Inscrit en 2004, le bien comprend la tour pyramidale, deux mosquées, la nécropole et la place de pierre blanche. La fiche UNESCO date la structure pyramidale de 1495, sous Askia Mohamed.",
    rubricSlug: "histoire",
    contentLabel: "fait_historique_etabli",
    sourceIds: ["src-unesco-1139"],
    photo: PHOTOS.askia,
    country: "Mali",
    region: "afrique",
    sourceDate: "2004",
    body: `## Le bien

La fiche UNESCO du Tombeau des Askia, inscrite en 2004 selon les critères (ii), (iii) et (iv), situe le site dans la ville de Gao. Elle énumère la tour pyramidale, deux mosquées à toit plat, la nécropole et la place de pierre blanche. Elle indique que la structure pyramidale a été construite par Askia Mohamed, empereur du Songhaï, en 1495, lorsque Gao devint capitale et que l’islam fut adopté comme religion officielle.

## Une architecture encore en usage

La synthèse présente le tombeau comme un exemple de l’adaptation des traditions locales aux exigences de l’islam, et comme le vestige le plus important et le mieux conservé de l’empire songhaï des XVe et XVIe siècles. Elle souligne la forme tombeau-minaret, les salles de prière, le cimetière et l’espace d’assemblée, toujours en usage. Le style est dit soudano-sahélien, avec des formes arrondies et un enduit renouvelé après les pluies rares mais violentes.

## Enjeux de mémoire

Le monument relie pouvoir politique, pratique religieuse et savoir-faire constructif ouest-africain. Il permet de parler d’un empire, d’une capitale et d’une architecture, plutôt que d’un Sahel réduit à la seule insécurité contemporaine.

## Limites

La date de 1495 et le nom d’Askia Mohamed sont ceux de la fiche. Les détails de chantier, le nombre d’ouvriers ou une biographie complète de l’empereur ne figurent pas dans les passages retenus. La photographie publiée montre la tour ; elle est créditée, et distincte du texte UNESCO.

## Sources

UNESCO World Heritage Centre, Tomb of Askia, https://whc.unesco.org/en/list/1139. Synthèse lue sur une copie archivée de la fiche.

## Lecture éditoriale

Ce texte est une information contemporaine vérifiée à partir de la source citée, pas une opinion du directeur. Les chiffres, noms et dates repris ici sont ceux que la source publie. Lorsqu’un détail manque — auteur institutionnel du chiffre, texte intégral, ou confirmation par une deuxième source interne — il est laissé ouvert plutôt que complété. La photographie associée, lorsqu’elle existe, est une image de lieu créditée : elle ne prouve pas l’événement raconté. La publication reste en français, même lorsque la source a été lue en anglais.
`,
  }),
  article({
    id: "hist-djenne",
    slug: "djenne-ville-ancienne-architecture-de-terre-et-sites-archeologiques",
    title: "Djenné, ville ancienne, architecture de terre et sites archéologiques",
    dek: "Le bien en série inscrit en 1988 comprend quatre sites archéologiques et le tissu ancien de Djenné. La fiche UNESCO le présente comme l’une des plus anciennes villes d’Afrique subsaharienne.",
    rubricSlug: "histoire",
    contentLabel: "fait_historique_etabli",
    sourceIds: ["src-unesco-116"],
    photo: PHOTOS.djenne,
    country: "Mali",
    region: "afrique",
    sourceDate: "1988",
    body: `## Composition du bien

La fiche des Vieilles villes de Djenné, inscrite en 1988 selon les critères (iii) et (iv), situe Djenné à environ 130 kilomètres au sud-ouest de Mopti et 570 kilomètres au nord-est de Bamako. Le bien en série comprend Djenné-Djeno, Hambarkétolo, Kaniana et Tonomba, ainsi que le tissu ancien de la ville actuelle, sur 48,5 hectares et dix quartiers.

## Ville, mosquée, fouilles

La synthèse dit que l’ensemble symbolise depuis longtemps la ville africaine typique et qu’il est représentatif de l’architecture islamique en Afrique subsaharienne. Elle insiste sur l’usage de la terre, la mosquée, les constructions civiles à contreforts et les maisons à façades travaillées. Des fouilles de 1977, 1981, 1996 et 1997 sont citées. Elles auraient mis au jour une histoire remontant au IIIe siècle avant notre ère, avec une structure urbaine préislamique, des constructions circulaires ou rectangulaires en banco dit djenné ferey.

## Pourquoi ce dossier

Djenné permet de parler d’urbanisme, de commerce ancien, d’architecture et d’archéologie. La ville habitée et les sites fouillés sont présentés ensemble. Ce n’est pas seulement un décor de mosquée.

## Limites

Les dates de fouilles et la formule « IIIe siècle B.C. » sont celles de la fiche. Cet article ne reconstitue pas le détail des campagnes archéologiques. La photographie montre la Grande Mosquée ; le bien UNESCO est plus large que ce seul édifice.

## Sources

UNESCO World Heritage Centre, Old Towns of Djenné, https://whc.unesco.org/en/list/116. Synthèse lue sur une copie archivée de la fiche.

## Lecture éditoriale

Ce texte est une information contemporaine vérifiée à partir de la source citée, pas une opinion du directeur. Les chiffres, noms et dates repris ici sont ceux que la source publie. Lorsqu’un détail manque — auteur institutionnel du chiffre, texte intégral, ou confirmation par une deuxième source interne — il est laissé ouvert plutôt que complété. La photographie associée, lorsqu’elle existe, est une image de lieu créditée : elle ne prouve pas l’événement raconté. La publication reste en français, même lorsque la source a été lue en anglais.
`,
  }),
  article({
    id: "hist-robben-island",
    slug: "robben-island-prison-hopital-et-memoire-de-la-liberte",
    title: "Robben Island, de la prison à la mémoire de la liberté",
    dek: "Inscrite en 1999, l’île a servi de prison, d’hôpital et de base militaire. La fiche UNESCO relie surtout la prison de la fin du XXe siècle au triomphe de la démocratie sur l’oppression.",
    rubricSlug: "histoire",
    contentLabel: "fait_historique_etabli",
    sourceIds: ["src-unesco-916"],
    photo: PHOTOS.robben,
    country: "Afrique du Sud",
    region: "afrique",
    sourceDate: "1999",
    body: `## Une histoire longue

La fiche de Robben Island, inscrite en 1999 selon les critères (iii) et (vi), rappelle que l’île a servi, entre le XVIIe et le XXe siècle, de prison, d’hôpital pour des groupes jugés socialement indésirables, et de base militaire. Parmi les vestiges cités : des carrières du XVIIe siècle, la tombe de Hadije Kramat morte en 1755, des bâtiments administratifs du XIXe siècle, un petit phare, l’église des lépreux, des structures militaires de la Seconde Guerre mondiale, et la prison de haute sécurité de l’apartheid commencée dans les années 1960.

## Ce que le lieu signifie

La synthèse place la valeur symbolique de l’île dans cette histoire sombre, puis dans sa fin : dans les années 1990, le régime d’apartheid a été rejeté par le peuple sud-africain, et les prisonniers politiques ont recouvré la liberté. Le critère (vi) parle du triomphe de l’esprit humain, de la liberté et de la démocratie sur l’oppression.

## Lecture

Robben Island est un lieu de violence d’État. Le traiter seulement comme une prison effacerait la libération que la fiche place au centre de sa valeur universelle. Le dossier retient les deux : la fonction carcérale, et la sortie de cette fonction.

## Limites

La fiche ne donne pas ici la liste des prisonniers ni le détail des procès. Ces éléments demanderaient d’autres archives. La photographie montre un mur et un mirador ; elle ne représente pas une personne nommée.

## Sources

UNESCO World Heritage Centre, Robben Island, https://whc.unesco.org/en/list/916. Synthèse lue sur une copie archivée de la fiche.

## Lecture éditoriale

Ce texte est une information contemporaine vérifiée à partir de la source citée, pas une opinion du directeur. Les chiffres, noms et dates repris ici sont ceux que la source publie. Lorsqu’un détail manque — auteur institutionnel du chiffre, texte intégral, ou confirmation par une deuxième source interne — il est laissé ouvert plutôt que complété. La photographie associée, lorsqu’elle existe, est une image de lieu créditée : elle ne prouve pas l’événement raconté. La publication reste en français, même lorsque la source a été lue en anglais.
`,
  }),
  article({
    id: "hist-lalibela",
    slug: "lalibela-onze-eglises-medievales-taillees-dans-la-roche",
    title: "Lalibela, onze églises médiévales taillées dans la roche",
    dek: "Inscrites en 1978, les églises rupestres de Lalibela sont attribuées par la fiche UNESCO au roi Lalibela, qui aurait voulu bâtir au XIIe siècle une « Nouvelle Jérusalem ».",
    rubricSlug: "histoire",
    contentLabel: "fait_historique_etabli",
    sourceIds: ["src-unesco-18"],
    photo: PHOTOS.lalibela,
    country: "Éthiopie",
    region: "afrique",
    sourceDate: "1978",
    body: `## Le site

La fiche des Rock-Hewn Churches de Lalibela, inscrite en 1978 selon les critères (i), (ii) et (iii), situe le bien dans une région montagneuse du cœur de l’Éthiopie, à quelque 645 kilomètres d’Addis-Abeba. Elle parle de onze églises monolithiques médiévales taillées dans la roche.

## Attribution et plan

La construction est attribuée au roi Lalibela, qui aurait entrepris au XIIe siècle une « Nouvelle Jérusalem » après que des conquêtes musulmanes eurent interrompu les pèlerinages chrétiens vers la Terre sainte. La fiche note que Lalibela a prospéré après le déclin de l’empire d’Aksoum. Elle distingue un groupe au nord de la rivière Jordan et un groupe au sud, puis l’église isolée de Biete Ghiorgis, reliée par un système de tranchées.

Les églises n’ont pas été bâties de façon traditionnelle : elles ont été creusées dans des blocs monolithiques, puis taillées pour former portes, fenêtres, colonnes, étages et toits. Un réseau de fossés de drainage, de tranchées et de passages cérémoniels complète l’ensemble.

## Lecture

Lalibela est un fait d’histoire religieuse et technique éthiopienne. Le dossier met en avant le travail de la pierre, l’organisation du site et la continuité d’un paysage chrétien, sans faire de l’Éthiopie un simple arrière-plan de famine ou de guerre.

## Limites

L’attribution au roi Lalibela et le motif de la Nouvelle Jérusalem sont ceux de la fiche UNESCO, qui les présente comme une tradition d’attribution. Cet article ne tranche pas les débats d’historiens au-delà de cette source. La photographie montre Bete Giyorgis.

## Sources

UNESCO World Heritage Centre, Rock-Hewn Churches, Lalibela, https://whc.unesco.org/en/list/18. Synthèse lue sur une copie archivée de la fiche.

## Lecture éditoriale

Ce texte est une information contemporaine vérifiée à partir de la source citée, pas une opinion du directeur. Les chiffres, noms et dates repris ici sont ceux que la source publie. Lorsqu’un détail manque — auteur institutionnel du chiffre, texte intégral, ou confirmation par une deuxième source interne — il est laissé ouvert plutôt que complété. La photographie associée, lorsqu’elle existe, est une image de lieu créditée : elle ne prouve pas l’événement raconté. La publication reste en français, même lorsque la source a été lue en anglais.
`,
  }),
  article({
    id: "hist-citadelle-haiti",
    slug: "citadelle-sans-souci-ramiers-les-premiers-monuments-de-l-independance-haitienne",
    title: "Citadelle, Sans-Souci, Ramiers : les premiers monuments de l’indépendance haïtienne",
    dek: "Inscrit en 1982, le Parc national historique est présenté par l’UNESCO comme l’ensemble des premiers monuments construits après la liberté conquise, et comme le premier monument de l’indépendance pour les Haïtiens.",
    rubricSlug: "histoire",
    contentLabel: "fait_historique_etabli",
    sourceIds: ["src-unesco-180"],
    photo: PHOTOS.citadelle,
    country: "Haïti",
    region: "caraibes-antilles",
    sourceDate: "1982",
    body: `## Le parc

La fiche du National History Park – Citadel, Sans Souci, Ramiers, inscrite en 1982 selon les critères (iv) et (vi), situe le bien dans le nord d’Haïti. La synthèse indique que le parc a été créé par décret présidentiel en 1978 et couvre 25 kilomètres carrés. Il comprend le palais de Sans-Souci et ses annexes, la Citadelle Henry et le site des Ramiers.

## Indépendance et défense

La fiche date ces monuments du début du XIXe siècle, après la proclamation de l’indépendance. Elle rappelle que le 1er janvier 1804, après quatorze ans de lutte, Jean-Jacques Dessalines proclama la République indépendante d’Haïti. Dessalines confia au général Henri Christophe la construction d’une forteresse sur le pic Laferrière pour protéger la jeune république. La Citadelle Henry, à 970 mètres, est décrite comme un exemple de génie militaire du début du XIXe siècle. Les plans sont attribués au Haïtien Henry Barré, avec un rôle prépondérant probable de Christophe dans leur conception.

## Lecture

Ce dossier caribéen porte sur la révolution haïtienne, la construction d’un État et une architecture de défense. Il ne réduit pas Haïti à l’actualité de la violence. La fiche elle-même parle de symboles universels de liberté.

## Limites

Les formulations « premier » monument de l’indépendance sont celles de la synthèse UNESCO. Le détail des années de chantier n’est pas entièrement repris ici. La photographie montre la Citadelle, pas l’ensemble du parc.

## Sources

UNESCO World Heritage Centre, National History Park – Citadel, Sans Souci, Ramiers, https://whc.unesco.org/en/list/180. Synthèse lue sur une copie archivée de la fiche.

## Lecture éditoriale

Ce texte est une information contemporaine vérifiée à partir de la source citée, pas une opinion du directeur. Les chiffres, noms et dates repris ici sont ceux que la source publie. Lorsqu’un détail manque — auteur institutionnel du chiffre, texte intégral, ou confirmation par une deuxième source interne — il est laissé ouvert plutôt que complété. La photographie associée, lorsqu’elle existe, est une image de lieu créditée : elle ne prouve pas l’événement raconté. La publication reste en français, même lorsque la source a été lue en anglais.
`,
  }),
];
