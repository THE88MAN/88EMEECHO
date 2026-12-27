/**
 * Textes de lancement rédigés à partir de sources consultées le 24 décembre 2026,
 * puis relus et développés le 27 décembre 2026 à partir des mêmes sources.
 * Signature rédactionnelle. Aucun article n’est signé du directeur.
 */

import { PHOTOS, type CreditedPhoto } from "./media";
import type { CmsArticle, ContentLabel, GeoRegion, RubricSlug } from "./types";

const PUBLISHED = "2026-12-24T04:00:00Z";
const UPDATED = "2026-12-27T21:00:00Z";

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
    updatedAt: UPDATED,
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
    photo: PHOTOS.nimaHighway,
    country: "Ghana",
    region: "afrique",
    sourceDate: "2026-12-23",
    une: true,
    body: `## Un message de Noël adressé d’abord aux conducteurs

À Accra, le mardi 22 décembre 2026, le président John Dramani Mahama a parlé de Noël depuis le parvis de la présidence, lors du Presidential Festival of Nine Lessons and Carols. Graphic Online en a rendu compte le lendemain, à partir d’une dépêche de la Ghana News Agency. Le journal situe le propos dans un moment précis : à partir du week-end, les familles commencent à rentrer vers leurs villes d’origine.

Le président n’a pas seulement souhaité de bonnes fêtes. Il a demandé aux conducteurs de faire preuve de retenue, de respecter le code de la route et d’éviter la vitesse, afin d’éviter des morts et des blessures. Il a dit réserver son dernier mot aux chauffeurs : « Please, please, please, those drivers who drive recklessly and speed and kill people’s children, I am appealing to you! » Puis : « There is no hurry. Take them in one piece to where they are going and let them enjoy Christmas. »

## Ce que disent les chiffres repris par le journal

Graphic Online écrit que des chiffres officiels font état de 2 555 personnes mortes dans des accidents de la route entre janvier et novembre 2026. Le même article attribue au Motor Traffic and Transport Department, dont les chiffres ont été transmis à la National Road Safety Authority, 12 378 accidents sur la période, 21 096 véhicules impliqués et 14 717 blessés. Il ajoute que les 2 555 morts représentent une baisse de 4,4 % par rapport aux 2 673 morts de la même période en 2025.

Ces chiffres restent ceux que le journal présente comme officiels. Cette rédaction n’a pas consulté le bulletin de l’autorité routière elle-même. Ils portent sur onze mois, pas sur la seule semaine de Noël. La baisse d’une année sur l’autre n’efface pas, selon le journal, le poids de plusieurs milliers de morts.

## Contrôles, fêtes, et responsabilité des passagers

Le président a dit avoir demandé à TrafficTech de déployer des unités mobiles sur les grands axes pour renforcer le contrôle de la vitesse. Il a prévenu que les conducteurs au-dessus des limites recevraient des alertes et seraient sanctionnés. Il a aussi mis en garde contre l’excès d’excitation pendant les fêtes : « Sometimes we get too exuberant and do crazy things. And before we find out, we are either injured or we become a casualty of Christmas. »

Le journal rappelle, de son côté, que la National Road Safety Authority identifie décembre comme une période à haut risque, parce que les voyages, les courses et les rassemblements augmentent l’exposition aux accidents. Il cite les consignes déjà répétées par les autorités : respecter les limitations, éviter les dépassements dangereux, ne pas conduire sous l’effet de l’alcool, vérifier que le véhicule est en état de circuler. Passagers et autres usagers sont aussi invités à s’exprimer contre une conduite dangereuse.

Un article antérieur du même journal, daté du 22 décembre, rapportait déjà un avertissement de Mahama contre les excès de vitesse avant les voyages de fête. Les deux textes se recoupent sur le moment et sur le destinataire de l’appel.

## Pourquoi ce texte compte

La sécurité routière est ici un fait de vie quotidienne. L’enjeu immédiat est le trajet des familles pendant la semaine de Noël. L’enjeu public est la répétition d’un appel présidentiel alors que le journal présente un bilan déjà élevé avant même la fin de l’année. Le président a aussi souhaité, au nom de la First Lady Lordina Mahama, de sa famille et du gouvernement, un joyeux Noël et une année prospère. Cette formule de vœux ne change pas le cœur du message : ramener les voyageurs « in one piece ».

## Ce qui reste ouvert

Le texte ne précise pas combien des 2 555 morts concernent la seule période des fêtes. Aucune causalité n’est établie ici entre le message présidentiel et une baisse ultérieure des accidents : les départs venaient tout juste de commencer. La photographie associée montre une voie d’Accra ; elle ne documente ni le service religieux ni un accident.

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
    photo: PHOTOS.makolaEntrance,
    country: "Ghana",
    region: "afrique",
    sourceDate: "2026-12-22",
    body: `## Dans le centre d’Accra, à quelques jours de Noël

Les marchés du centre d’Accra sont un lieu ordinaire de l’économie urbaine ghanéenne. Le 22 décembre 2026, Graphic Online a publié un reportage de Joyce Timbillah Awuni sur les achats de fête dans le quartier central des affaires. Le titre du journal parle de foules. Le texte, lui, décrit surtout des ventes faibles, des prix en hausse et des budgets trop justes.

L’équipe de Daily Graphic présente ces observations comme le résultat d’une visite, pas comme une enquête statistique nationale. Le reportage dit que l’enjeu n’est pas seulement d’acheter ou de vendre : il s’agit aussi de tenir un commerce et de garder un peu d’esprit de Noël dans des foyers où chaque cedi compte.

## Ce que disent les commerçantes

Ama Pokuaa, vendeuse de vêtements, mariée et mère de deux enfants, dit qu’elle pouvait l’an dernier dépasser 1 500 cedis de ventes par jour, assez pour se réapprovisionner la semaine suivante. Cette année, elle dit peiner à atteindre 500 cedis.

Paulina Azule, elle aussi mariée et mère de deux enfants, dit être passée d’environ 2 000 cedis par jour à une lutte pour atteindre 1 000. Elle relie une partie de la baisse au prix élevé des robes, qui ferait hésiter les clientes. Beaucoup demandent le prix et s’en vont. Elle envisage de petites baisses pour attirer les acheteurs.

Mary Dogbe, mère célibataire d’un enfant, dit que le commerce n’a pas été aussi bon qu’elle l’espérait. Elle précise toutefois avoir pu acheter et vendre sans emprunt, alors que les années précédentes elle dépendait du crédit pour s’approvisionner.

Mary Antwiwaa, mariée et mère de trois enfants, décrit aussi un commerce faible. Elle le relie au changement de gouvernement, sans donner ses chiffres de ventes.

## Ce que disent les acheteurs

Asantewaa, étudiante, dit être venue chercher des denrées et chercher encore des tomates abordables. « Christmas is always tough », rapporte le journal. Elle dit avoir épuisé un budget de 1 000 cedis et devoir retirer encore de l’argent. Elle attribue une partie de la hausse des prix à la demande de fête.

Akosua Bertha, mère célibataire d’un enfant, dit que certains prix ont un peu baissé, mais que le manque d’argent en circulation rend toujours les courses difficiles. On peut prévoir dix ou onze articles et rentrer avec cinq ou six. « Not everything is cheap. Some items are a little cheaper, while others are more expensive. »

Veronica, mariée, mère de quatre enfants, travaille dans un petit restaurant. Elle dit que l’activité était meilleure l’an dernier. Les quantités préparées ont été réduites, parce que les clients n’achètent plus autant. Parfois, l’argent manque pour les ingrédients : le commerce prend alors des fournitures à crédit et rembourse après les ventes.

## Deux lectures du même marché

Le reportage ne réduit pas Accra à une crise générale. Il décrit un moment commercial précis, avec des paroles de vendeuses et d’acheteurs. D’un côté, des commerçantes comparent leurs recettes à celles de l’an dernier. De l’autre, des acheteurs disent que l’argent prévu ne suffit plus. Les vendeurs de vêtements parlent de clients qui demandent le prix puis partent. Les vendeuses de nourriture disent réduire les quantités préparées.

Ce texte complète, sans le contredire mécaniquement, le reportage du même journal sur le marché de bétail d’Avenor, où d’autres commerçants décrivent au contraire une reprise des ventes avant Noël. Les deux textes parlent de lieux et de produits différents.

## Ce qui reste ouvert

Aucun pourcentage national de baisse des ventes n’est donné. Les montants restent ceux de personnes rencontrées par le journal. On ne peut pas en déduire l’état de tous les marchés du Ghana, ni une cause unique de la hausse des prix. La photographie montre l’entrée du marché de Makola ; le reportage parle des marchés du centre d’Accra sans nommer Makola.

## Sources

Graphic Online, « Shoppers crowd Accra Central markets », 22 décembre 2026. https://www.graphic.com.gh/news/general-news/ghana-news-shoppers-crowd-accra-central-markets.html`,
  }),
  article({
    id: "news-ghana-betail",
    slug: "accra-les-ventes-de-betail-reprennent-avant-noel",
    title: "À Accra, les ventes de bétail reprennent avant Noël, avec des prix encore disputés",
    dek: "Au marché d’Avenor, Graphic Online rapporte une fréquentation plus forte des ménages qui préparent les fêtes. Les vendeurs ne s’accordent pas tous sur le sens des prix.",
    rubricSlug: "actualites",
    contentLabel: "information_contemporaine_verifiee",
    sourceIds: ["src-graphic"],
    photo: PHOTOS.ghanaSheep,
    country: "Ghana",
    region: "afrique",
    sourceDate: "2026-12-23",
    body: `## Au marché d’Avenor, les bêtes de Noël

La vente de chèvres et de moutons fait partie des préparatifs de Noël dans de nombreux foyers ghanéens. Le 23 décembre 2026, Graphic Online a publié un reportage d’Eugene Osei et Rufai Nazefa après une visite au marché de bétail d’Avenor, dans la capitale. Le journal écrit que les ventes ont pris de l’élan, et que vendeurs et bouchers font état d’une clientèle plus nombreuse.

Sur place, les journalistes décrivent des commerçants occupés par des clients qui demandent les prix et achètent pour les fêtes. Les prix varient selon la taille et le type d’animal. Certains vendeurs disent que les prix ont baissé par rapport aux années précédentes ; d’autres disent qu’ils ont légèrement monté ces derniers jours avec la demande.

## Des prix qui ne racontent pas tous la même histoire

Seidu Bobobo, vendeur, dit que les petites bêtes se vendaient autour de 1 200 cedis, et les plus grandes à partir d’environ 2 500 cedis. Il dit aussi que les ventes se sont nettement améliorées pendant la saison, avec des clients plus fréquents que les mois précédents.

Un autre vendeur, Adam, dit que les chèvres se vendaient entre 1 000 et 5 000 cedis, certaines plus grandes jusqu’à 7 000 et 9 000 cedis. Pour les moutons, il cite 2 000 cedis, puis 2 200, 2 500, 2 700 et au-delà selon la taille. Il estime que les prix ont un peu baissé par rapport au Noël précédent : un client qui peinait à acheter une bonne bête avec 1 000 cedis pourrait désormais en trouver une à un prix relativement plus bas. Il dit aussi que le transport d’un animal de Bawku à Accra serait passé de 120 à 100 cedis. Il s’inquiète toutefois d’une possible pénurie avant Noël, liée selon lui à une baisse des animaux arrivant du Burkina Faso et du Nigeria.

## Les acheteurs ne sont pas d’accord entre eux

Akua, qui dit n’avoir pas acheté de chèvre depuis longtemps, a décidé d’en prendre une pour décembre. La bête coûtait 1 500 cedis, plus 100 cedis pour l’abattage. Elle juge le prix élevé : « I had little choice but to pay the asking price because I wanted the animal and that was the price sellers were offering ». Elle estime que les prix n’ont pas vraiment baissé par rapport à l’an dernier.

Joyce, qui dit acheter du bétail presque chaque Noël, pense au contraire que les prix sont devenus plus abordables. Là où une bête coûtait environ 2 200 cedis, on pourrait désormais en trouver une autour de 1 200. Un autre acheteur attribue cette meilleure accessibilité à l’arrivée d’animaux du Mali, du Nigeria, du Burkina Faso, de Côte d’Ivoire et du Niger.

## Un boucher parle d’achats plus précoces

Yussif, boucher, dit que les clients viennent progressivement acheter chèvres et moutons, et que l’activité est meilleure qu’à la même période l’an dernier. Il attribue la baisse des prix à l’appréciation du cedi face au dollar et au franc CFA, qui aurait réduit le coût d’entrée des animaux. Il dit aussi que les achats ont commencé vers le 14 décembre, alors que l’an dernier beaucoup attendaient les 22, 23 et 24. Les commerçants espèrent que l’offre suffira jusqu’à Noël.

## Pourquoi ces voix comptent

Ce marché montre une économie festive concrète : pouvoir d’achat, prix alimentaires, travail des vendeurs, transport depuis le nord et depuis les pays voisins. Il ne dit pas, à lui seul, l’état de tous les marchés d’Accra. Le reportage du même journal sur le centre-ville décrit d’autres commerçants en difficulté. Les deux textes parlent de lieux et de produits différents.

## Ce qui reste ouvert

Les montants cités sont ceux de vendeurs et d’acheteurs, pas une mercuriale officielle. Le reportage ne donne pas le nombre d’animaux vendus. La photographie montre des moutons dans le nord du Ghana en 2015 ; elle ne montre pas Avenor ni les ventes de décembre 2026.

## Sources

Graphic Online, « Livestock sales pick up ahead of Christmas », 23 décembre 2026. https://www.graphic.com.gh/news/general-news/ghana-news-livestock-sales-pick-up-ahead-of-christmas.html`,
  }),
  article({
    id: "news-ghana-route-accra-kumasi",
    slug: "la-mise-en-deux-fois-deux-voies-accra-kumasi-avance-malgre-les-dettes",
    title: "La mise à deux fois deux voies Accra-Kumasi avance, malgré les dettes et les litiges",
    dek: "Après une visite de chantier le 22 décembre 2026, Graphic Online décrit des travaux encore en cours sur les contournements. Un élu d’opposition affirmait la veille que les chantiers étaient abandonnés.",
    rubricSlug: "actualites",
    contentLabel: "information_contemporaine_verifiee",
    sourceIds: ["src-graphic"],
    photo: PHOTOS.accraKumasiLindaDor,
    country: "Ghana",
    region: "afrique",
    sourceDate: "2026-12-23",
    body: `## Un axe majeur, un débat sur l’abandon

La route Accra-Kumasi est un axe majeur du Ghana. Sa mise à deux fois deux voies fait l’objet d’un débat public sur les délais, les paiements aux entreprises et l’orpaillage illégal. Le 23 décembre 2026, Graphic Online a publié le compte rendu d’une visite de journalistes le mardi 22 décembre, sous la signature de Nana Konadu Agyeman.

La visite a eu lieu le lendemain d’une conférence de presse de Kennedy Nyarko Osei, député d’Akim Swedru et ranking member de la commission parlementaire des routes. Il accusait le gouvernement d’avoir abandonné le projet, les entreprises s’étant retirées faute de paiement. Il citait des créances routières passées de 17,66 milliards de cedis en décembre 2024 à 31,74 milliards en décembre 2025, puis 34,51 milliards en septembre 2026, soit une hausse de 16,85 milliards, ou 95,4 %, en 21 mois. Il ajoutait que 34,5 milliards représentent environ quatre fois le plafond budgétaire 2027 du ministère, 8,48 milliards, et dix fois le Road Fund 2027, 3,47 milliards. « Unpaid contractors cannot stay on site », a-t-il dit.

## Ce que les journalistes disent avoir vu

Le journal écrit que les travaux progressent et que des entreprises restent prudemment optimistes quant à l’échéance de décembre 2027, malgré le financement, les indemnisations et l’orpaillage. Sur les sites, des engins étaient déployés. Le rythme des travaux restait toutefois un sujet de préoccupation.

Sur le lot 2, le contournement nord de Bunso-Osino, long de 11,6 kilomètres et réalisé par First Sky Limited, des ingénieurs estimaient l’avancement passé d’environ 65 % avant septembre 2026 à près de 70 %, avec du remblai et des dalots en cours. Amarkwei Amartey, représentant du bureau d’études, a dit que le chantier continuait, parfois la nuit, et que les ponts autrefois isolés n’étaient plus seulement des structures suspendues. Il a aussi dit que le financement restait le principal frein : « They should be paid. » Des camions et des véhicules de passagers utilisaient déjà des portions inachevées, ce qui soulageait une partie du trafic de l’ancienne route.

## Anyinam et Enyiresi

L’équipe s’est ensuite rendue sur le contournement d’Anyinam, long de 6,1 kilomètres, réalisé par Maripoma Enterprise sur les lots 3 et 4. Des ouvriers étaient présents, en pause déjeuner. Nana Kwesi Agyepong, directeur technique du consultant, estimait un passage inférieur un peu au-dessus de 40 %, avec un rythme plus lent que prévu, notamment à cause des personnes affectées par le projet. Il montrait encore des bâtiments sur l’emprise. Malgré cela, d’importantes portions avaient été asphaltées, et certaines sections étaient partiellement ouvertes.

Sur le contournement d’Enyiresi, lot 5, long de 9,1 kilomètres et réalisé par Memphis Metropolitan Limited, le journal note un changement visible depuis septembre : un dalot alors découvert avait été recouvert de terre, ce qui permettait aux véhicules d’avancer vers le passage inférieur. Wisdom Dzotsi, chef de chantier, a rejeté l’idée d’un abandon : « There's no way you leave site from September and then December you'll be able to achieve this. » Il a reconnu des retards de paiement des certificats intermédiaires, et dit avoir exprimé au ministre des Routes une incertitude sur décembre 2027, tout en visant de gros terrassements au premier trimestre 2027.

## L’orpaillage, un autre risque

Au-delà des dettes et des indemnisations, le journal décrit l’orpaillage illégal près de sections des contournements de Bunso-Osino et d’Anyinam. Des ingénieurs s’inquiètent de retenues d’eau artificielles créées par des orpailleurs : une rupture pourrait provoquer inondation, érosion et dégâts sur la nouvelle route.

## Ce qui reste ouvert

Les pourcentages d’avancement viennent des ingénieurs rencontrés, pas d’un procès-verbal public consulté ici. Les montants de créances attribués à l’élu n’ont pas été recoupés auprès du ministère dans le cadre de cet article. La photographie montre l’aire de repos Linda Dor sur l’axe Accra-Kumasi ; elle ne montre pas les chantiers visités le 22 décembre.

## Sources

Graphic Online, « Accra-Kumasi dualisation advances despite funding, compensation and galamsey hurdles », 23 décembre 2026. https://www.graphic.com.gh/news/general-news/accra-kumasi-dualisation-advances-despite-funding-compensation-and-galamsey-hurdles.html`,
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
    body: `## Un bilan publié en décembre 2026, sur l’année 2025

Le Basic Health Care Provision Fund est un instrument créé par le National Health Act pour renforcer les soins de santé de base, en particulier pour les populations vulnérables. Le 23 décembre 2026, Premium Times, sous la signature de Fortune Eromonsele, a rendu compte d’un scorecard 2025 publié le mercredi par Africa Health Budget Network. Le document porte sur la santé reproductive, maternelle, néonatale, infantile, adolescente et des personnes âgées, ainsi que la nutrition. Il examine 2023-2025 sous trois angles : gouvernance, allocation et décaissement, redevabilité.

## Les chiffres du fonds et de la vaccination

Selon Premium Times, seuls 28,09 % des fonds alloués au BHCPF en 2025 ont été libérés, soit 83,73 milliards de nairas sur 298,04 milliards. Le même article indique que seuls 21 % des 231 milliards de nairas alloués à la vaccination auraient été libérés. Le journal emploie « reportedly » pour ce second chiffre, ce qui signale lui-même une prudence.

Le scorecard indique aussi que le budget national de la santé est passé de 1,23 billion de nairas en 2024 à 1,91 billion en 2025, soit seulement 3,47 % du budget national de 54,99 billions. C’est loin de l’engagement de 15 % de la déclaration d’Abuja de 2001. L’allocation du BHCPF est passée de 125,74 milliards en 2024 à 298,04 milliards en 2025, sans que le décaissement suive. La part libérée serait tombée de 71,65 % en 2023 à 28,09 % en 2025. L’allocation au Presidential Vaccine Access Committee serait passée de 137,21 milliards en 2024 à 60 milliards en 2025.

## Au-delà du fonds : adolescents, États, données

Le scorecard note qu’une ligne budgétaire pour les services de santé adaptés aux adolescents et aux jeunes a été maintenue sur les trois années, avec une baisse en 2024 puis une légère hausse en 2025. Il juge toutefois les montants et les délais de libération insuffisants.

Il relève aussi des faiblesses d’application au niveau des États : plusieurs n’auraient pas de départements de santé familiale fonctionnels ni de groupes techniques de santé maternelle, néonatale et infantile. Il cite des difficultés sur la politique nationale de qualité, le plan d’urgence RMNCAEH+N, et la politique de transfert de tâches. Il déplore un accès public limité aux données financières, aux marchés publics et aux services, y compris des données désagrégées insuffisantes dans le DHIS2, et une publication irrégulière des budgets détaillés et des rapports d’audit sur le site du ministère fédéral de la Santé.

## Ce que demandent les auteurs du scorecard

Africa Health Budget Network et ses partenaires demandent une hausse progressive des allocations vers l’objectif d’Abuja, des libérations plus rapides par le ministère des Finances et le bureau du comptable général, le respect des engagements Family Planning 2030, des départements de santé familiale dans les États, et une publication régulière des performances budgétaires. Le scorecard est présenté comme un outil pour que la société civile, les journalistes, les jeunes et les partenaires puissent demander des comptes.

## Ce qui reste ouvert

Les pourcentages sont ceux du scorecard tels que rapportés par Premium Times. Cette rédaction n’a pas recalculé les décaissements à partir des documents du Trésor. Le scorecard porte sur 2025, alors que l’article paraît en décembre 2026 : il s’agit d’un bilan publié, pas d’un décaissement du jour. La photographie montre un centre de santé primaire à Zhewu, dans l’État de Nasarawa ; l’article ne parle pas de ce centre.

## Sources

Premium Times, « Nigeria released only 28% of health fund allocation in 2025, scorecard reveals », 23 décembre 2026. https://www.premiumtimesng.com/health/health-news/934453-nigeria-released-only-28-of-health-fund-allocation-in-2025-scorecard-reveals.html`,
  }),
  article({
    id: "news-namibie-perspectives",
    slug: "namibie-une-croissance-attendue-vers-2-6-pour-cent-en-2027",
    title: "Namibie : une croissance d’environ 2,6 % attendue en 2027, sans promesse d’emplois immédiats",
    dek: "The Namibian publie une note de perspectives pour 2027, signée Rainer Ritter. La reprise y est liée aux mines, à la construction et à la consommation, et reste exposée aux prix des matières premières, à la fièvre aphteuse et au climat.",
    rubricSlug: "actualites",
    contentLabel: "analyse_geopolitique",
    sourceIds: ["src-namibian"],
    photo: PHOTOS.windhoek,
    country: "Namibie",
    region: "afrique",
    sourceDate: "2026-12-23",
    body: `## Une note d’analyste, pas un communiqué statistique

Le 23 décembre 2026, The Namibian a publié un texte intitulé « Namibia Economic Outlook 2027 », signé Rainer Ritter, présenté comme analyste économique indépendant et ancien directeur général de la Namibia Financial Institutions Supervisory Authority. Il s’agit d’une lecture de perspectives, pas d’un communiqué du bureau national de statistique reproduit ici.

Le texte affirme que l’économie devrait croître d’environ 2,6 % en 2027, après une année 2026 plus faible que prévu. Il attribue ce soutien à la production d’uranium et d’or, à l’investissement minier, à la construction, à l’agriculture et à une amélioration graduelle de la consommation intérieure. Il cite aussi des vulnérabilités : prix internationaux des matières premières, tensions géopolitiques, coûts de l’énergie, fièvre aphteuse, et un risque climatique lié à un El Niño projeté, avec des conditions plus sèches et la possibilité d’une sécheresse.

## Ce que l’auteur dit aux entreprises

Pour le secteur privé, Ritter voit à la fois des ouvertures et de l’incertitude. Mines, énergies renouvelables, logistique, tourisme, agriculture et infrastructures offrent selon lui des possibilités d’investissement. Il distingue toutefois les découvertes pétrolières et gazières, ainsi que l’hydrogène vert, des bénéfices immédiats : viabilité commerciale, décisions d’investissement et mise en œuvre prendraient du temps.

Il cite des contraintes de structure : demande intérieure relativement faible, coûts d’exploitation élevés, pénurie de compétences, incertitude réglementaire, accès limité au financement, surtout pour les petites et moyennes entreprises. Les pressions budgétaires et la nécessité de contenir la dépense publique pourraient aussi freiner l’investissement public. Il appelle à des stratégies prudentes, centrées sur la productivité, la compétitivité, l’export et la diversification, et à un partenariat plus fort entre État et secteur privé. Il mentionne le Namibia Public-Private Forum, où la présidente Netumbo Nandi-Ndaitwah se serait dite engagée à lever les obstacles aux affaires, tout en souhaitant une administration plus rapide pour les investisseurs.

## Ce que l’auteur dit des ménages

Pour les Namibiens ordinaires, Ritter juge les perspectives moins encourageantes que le chiffre de croissance. Une croissance de 2,6 % ne changerait pas grand-chose au quotidien, compte tenu de la croissance démographique, du chômage élevé et des inégalités de revenus. L’inflation devrait se rapprocher d’environ 4 % en 2027, mais les ménages resteraient sous pression pour l’alimentation, le transport, le logement et l’électricité.

Le plus grand sujet reste selon lui l’emploi, surtout chez les jeunes. Beaucoup de foyers dépendent d’un seul revenu, d’autres de l’économie informelle. Sans investissement privé plus fort et sans création d’emplois durables, la croissance ne se traduirait pas assez en niveau de vie. Les citoyens attendraient aussi une meilleure éducation, santé, infrastructures et services publics, ainsi qu’une lutte contre la corruption.

## Le défi qu’il pose

Ritter écrit que la Namibie ne manque pas d’abord de potentiel, mais de conversion de ce potentiel en investissement productif et en emplois. La priorité de 2027 serait de passer d’une économie surtout tirée par la dépense publique et les ressources naturelles à une économie plus diversifiée, compétitive et menée par le secteur privé. Le succès ne devrait pas se mesurer seulement au PIB, aux exportations minières ou à l’investissement étranger, mais au nombre d’emplois durables et à l’amélioration tangible de la vie quotidienne. Il demande aussi un soutien pour amortir l’effet de la fièvre aphteuse, et de s’abstenir d’investissements publics qui n’améliorent pas la vie de la majorité.

## Ce qui reste ouvert

Le chiffre de 2,6 % est une prévision avancée par l’auteur dans The Namibian. Cette rédaction ne le transforme pas en statistique officielle. Les jugements sur l’administration, l’emploi ou la corruption sont ceux de l’analyste. La photographie montre Independence Avenue à Windhoek : c’est une image de lieu, pas la preuve de la prévision.

## Sources

The Namibian, « Namibia Economic Outlook 2027 », Rainer Ritter, 23 décembre 2026. https://www.namibian.com.na/namibia-economic-outlook-2027/`,
  }),
  article({
    id: "news-namibie-agribank",
    slug: "namibie-la-demande-de-credit-agricole-augmente-en-2026",
    title: "Namibie : Agribank dit que la demande de crédit agricole a plus que doublé en 2026",
    dek: "Dans un entretien publié par The Namibian, la banque agricole décrit 463 demandes, contre un niveau plus de deux fois inférieur l’année précédente, dans un contexte de sécheresse, de coûts et de fièvre aphteuse.",
    rubricSlug: "actualites",
    contentLabel: "information_contemporaine_verifiee",
    sourceIds: ["src-namibian"],
    photo: PHOTOS.namibiaCattle,
    country: "Namibie",
    region: "afrique",
    sourceDate: "2026-12-23",
    body: `## Un entretien, pas un rapport de toutes les banques

L’agriculture namibienne dépend du climat, du prix des intrants et de l’accès au crédit. The Namibian a publié le 23 décembre 2026 un entretien signé Robert Eiman sur la demande de financement agricole en 2026, rédigé du point de vue d’Agribank. Les chiffres et les priorités ci-dessous sont ceux que la banque avance dans ce texte.

Agribank présente 2026 comme l’année d’un changement de rôle : d’un financeur agricole traditionnel vers une institution plus diversifiée, inclusive et orientée vers le développement, malgré la sécheresse, la fièvre aphteuse et la hausse des coûts.

## Ce que la banque dit avoir fait

Depuis avril 2026, Agribank dit avoir formé 2 071 agriculteurs via Agribank Training Services, soit 134 % de plus que l’année précédente, dont 50 % de femmes. Avec la German Sparkassenstiftung, elle dit avoir introduit des jeux de simulation de microentreprise pour renforcer la gestion, la tenue de comptes et l’idée de l’exploitation comme entreprise. Elle dit aussi avoir mis en place un programme d’allègement des arriérés pour des agriculteurs en difficulté.

Sur le National Youth Development Fund, Agribank dit avoir décaissé 67 prêts pour plus de 206 millions de dollars namibiens, dans la volaille, l’agroalimentaire, l’aquaculture et l’élevage de petit et gros bétail, entre autres. Elle cite aussi un financement et un mentorat ciblés pour la pomme de terre, afin de renforcer les filières horticoles, réduire les importations et améliorer la sécurité alimentaire.

## Les difficultés de l’année, selon la banque

Agribank attribue les difficultés de 2026 à la hausse du carburant, au coût des intrants, à la sécheresse et à la variabilité climatique. La fièvre aphteuse aurait encore perturbé l’élevage, le commerce et l’accès aux marchés. L’accès à un financement abordable resterait une contrainte, surtout pour les petits exploitants et les agriculteurs émergents. Ensemble, ces pressions auraient affaibli productivité, rentabilité et résilience.

## 463 demandes, plus du double

La banque indique que les demandes de financement ont plus que doublé pour atteindre 463 par rapport à l’année précédente. Elle attribue cette hausse à des dispositifs ciblés, notamment le National Youth Development Fund, des financements adossés au salaire et des initiatives Agriwomen, sur l’élevage, la volaille, les cultures de saison, l’agroalimentaire et l’irrigation. Elle y voit une reconnaissance croissante de l’agriculture comme voie d’activité économique, et le signe d’un besoin persistant de financements adaptés.

## Ce qu’elle annonce pour 2027

Pour 2027, Agribank dit vouloir une croissance agricole inclusive, diversifiée et durable, autour de cinq priorités : inclusion des jeunes, des femmes, des émergents et des agriculteurs précédemment désavantagés ; diversification vers l’horticulture notamment ; financement de chaîne de valeur ; formation ; financement vert, eau, irrigation et énergies renouvelables. Elle s’attend à une croissance agricole plus lente en 2027, à cause de la fièvre aphteuse, de conditions sèches attendues, et du niveau élevé de la récolte 2026.

## Ce qui reste ouvert

Les chiffres viennent d’Agribank, via The Namibian. Ils ne mesurent pas le crédit accordé par l’ensemble des banques namibiennes. Le texte ne donne pas le montant total prêté hors le fonds jeunesse. La photographie montre un élevage dans le centre de la Namibie : c’est une image de sujet, pas un dossier de crédit de 2026.

## Sources

The Namibian, « Demand for agricultural financing grows in 2026 », 23 décembre 2026. https://www.namibian.com.na/demand-for-agricultural-financing-grows-in-2026/`,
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
    body: `## Une reprise annoncée depuis Montego Bay

Le tourisme est un secteur d’emploi majeur en Jamaïque. L’ouragan Melissa a endommagé une partie de l’île. Le 23 décembre 2026, le Jamaica Gleaner, sous la signature d’Albert Ferguson, a rendu compte des propos du ministre du tourisme Edmund Bartlett lors de la réouverture du SeaGarden Beach Resort et d’un dîner de circonscription de St James East Central.

Le journal écrit que Bartlett s’attend à ce que le secteur dépasse en 2027 ses niveaux d’avant Melissa, grâce à l’augmentation des liaisons aériennes, à la réouverture d’hôtels et à des réservations anticipées solides. Il a dit que cette reprise devait rétablir des emplois et améliorer les conditions de vie de milliers de Jamaïcains qui dépendent du tourisme.

## Les chiffres avancés par le ministre

Selon Bartlett, cité par le Gleaner, l’aéroport international Sangster de Montego Bay a reçu 62 vols entrants le samedi, le plus haut niveau en une journée depuis l’ouragan. Il a estimé qu’environ 10 000 passagers étaient arrivés ce jour-là, avec des retombées pour les transporteurs, les hôtels et d’autres métiers du tourisme. Parmi les arrivées figurait le vol inaugural de Breeze Airways depuis Tampa, avec 127 passagers. « The recovery is coming back », a-t-il dit, en attendant encore plus de vols le dimanche et pendant la semaine de Noël.

## Avant Melissa, puis le choc

Le journal rappelle qu’avant l’arrivée de Melissa le 28 octobre 2025, la Jamaïque était en voie d’accueillir 4,3 millions de visiteurs et de générer 4,6 milliards de dollars américains de recettes touristiques pour 2025, soit des hausses projetées de 2,7 % et 7,1 % par rapport à 2024. Elle anticipait aussi une saison d’hiver 2025-2026 en hausse de 6,9 % pour les séjours et de 24,3 % pour les croisiéristes, avec 1,7 milliard de dollars de recettes. L’ouragan de catégorie 5 a interrompu cette trajectoire, endommagé hôtels et infrastructures, fermé temporairement des aéroports et déplacé des milliers de travailleurs du tourisme.

Malgré cela, le journal écrit que la Jamaïque a rapatrié environ 25 000 touristes en une semaine, avec hôteliers, compagnies aériennes, transporteurs, aéroports, sécurité et administrations. Dans les 24 heures, le ministère du Tourisme a créé une Tourism Recovery Task Force présidée par John Byles.

## Ce que le ministre dit avoir vu

Bartlett, qui représente la Jamaïque au conseil exécutif d’ONU Tourisme et co-préside le Global Tourism Resilience and Crisis Management Centre, dit avoir visité presque tous les hôtels rénovés après Melissa et vu l’enthousiasme des employés de retour au travail. Il dit que les hôtels affichent une occupation forte, y compris jusqu’en juillet, et que 2027 verra un tourisme pleinement rétabli au-delà d’avant Melissa. Il crédite l’administration d’Andrew Holness d’avoir créé les conditions de la reprise, tout en reconnaissant : « We haven’t solved all the problems by any means. » Il situe l’enjeu surtout dans l’ouest de l’île, où des milliers de familles dépendent du secteur.

## Ce qui reste ouvert

Les chiffres de vols et de passagers sont ceux avancés par le ministre et rapportés par le journal. Cette rédaction ne les a pas recoupés auprès de l’aéroport. La prévision pour 2027 reste une anticipation politique, pas un résultat déjà constaté. La photographie de l’aéroport Sangster, prise en mars 2024, est une image de lieu, sans lien avec le samedi cité.

## Sources

Jamaica Gleaner, « Tourism bounces back - Bartlett predicts industry will surpass pre-Melissa performance next year », 23 décembre 2026. https://jamaica-gleaner.com/article/news/20261223/tourism-bounces-back-bartlett-predicts-industry-will-surpass-pre-melissa`,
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
    body: `## Un Noël plus silencieux, loin de St Catherine

Les diasporas caribéennes ne sont pas un appendice de l’actualité insulaire. Le 23 décembre 2026, le Jamaica Gleaner a publié un article de Sashana Small sur des Jamaïcains vivant à l’étranger qui cherchent à garder un Noël reconnaissable. Le titre public dit que des insulaires à l’étranger recréent des traditions familières tout en manquant les rassemblements restés en Jamaïque.

Le journal ouvre sur Shandean Reid, partie vivre en Saskatchewan, au Canada, il y a cinq ans. Le texte dit que Noël est devenu plus silencieux pour elle, qu’elle s’est habituée au froid et construit une vie en Amérique du Nord, mais qu’elle regrette encore la fête familiale annuelle dans la maison familiale de St Catherine. Les photographies publiées par le journal, non reprises ici, montrent un dîner de Noël au Canada l’année précédente, une famille qui commence ses propres traditions, et un portrait de Shandean Reid.

## Ce que le texte public permet de dire

Une partie de l’article est réservée aux abonnés. Les faits retenus ici sont uniquement ceux lisibles sans contourner ce mur : le parcours de Shandean Reid, le lieu d’origine familiale, le froid canadien, et le sujet annoncé par le journal. Cette rédaction n’invente pas les autres témoignages que le titre laisse attendre.

Ce récit parle de transmission, de cuisine, de calendrier familial et de distance. Il montre une diaspora active, qui maintient des formes culturelles, sans réduire la Jamaïque à l’exil ou à la pauvreté. Le manque nommé par le journal n’est pas seulement celui d’un plat : c’est celui d’une fête annuelle dans une maison de St Catherine.

## Pourquoi s’arrêter au seuil du mur payant

Un média qui refuse d’inventer doit aussi refuser de compléter un article dont il n’a lu que l’ouverture. D’autres familles, d’autres villes, d’autres recettes peuvent figurer dans la suite réservée aux abonnés. Elles ne sont pas reprises ici. Aucun chiffre de population diasporique n’est avancé. Aucune photographie des personnes citées n’accompagne ce texte.

## Ce qui reste ouvert

Faute d’accès au texte intégral, d’autres témoignages annoncés par l’article ne sont pas repris. La photographie associée montre Spanish Town, chef-lieu de la paroisse de St Catherine nommée par le journal : c’est une image de lieu, pas le portrait des familles, ni la maison familiale citée.

## Sources

Jamaica Gleaner, « Keeping Christmas Jamaican - Islanders abroad recreate familiar traditions while missing family gatherings back home », 23 décembre 2026. https://jamaica-gleaner.com/article/news/20261223/keeping-christmas-jamaican-islanders-abroad-recreate-familiar-traditions`,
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
    body: `## Un pays, deux Noëls météo

Le temps des fêtes organise déplacements, travail agricole et vie urbaine. Le 23 décembre 2026, Daily Maverick, sous la signature de Reitumetse Pilane, a publié une prévision de Noël pour l’Afrique du Sud. Le titre public demande s’il faudra des parapluies ou des pinces de braai, ce qui situe la prévision dans un usage quotidien des fêtes.

Le journal écrit que les Sud-Africains font face à une prévision contrastée : une chaleur extrême jusqu’à 40 °C dans l’intérieur occidental, et des orages et averses qui s’atténuent mais persistent à l’intérieur des terres. Après des semaines de fortes pluies, le South African Weather Service dit que le jour de Noël pourrait apporter un répit, surtout dans les régions de pluies d’été. Plus à l’ouest, le Cap-Nord et le Cap-Occidental s’attendent à plusieurs jours très chauds.

## Ce que dit le service météorologique

Lehlohonolo Thobela, météorologue du Saws, est cité : « Parts of the central and eastern interior can expect isolated to scattered showers and thundershowers, while the western interior is expected to experience very hot to extremely hot conditions over the Christmas period. » Pour l’intérieur, le journal cite Gauteng, Mpumalanga, Limpopo et l’État libre. À Johannesburg, les routes de Noël pourraient encore être mouillées. Des pluies sont aussi attendues dans le nord-est et l’ouest du KwaZulu-Natal.

Thobela ajoute que la sévérité globale devrait diminuer, après des orages de week-end au KwaZulu-Natal qui ont endommagé des maisons, déraciné des arbres et provoqué des inondations locales. Des orages isolés restent possibles. Il invite à rester « weather-aware ».

## 36 à 40 °C à l’ouest

Daily Maverick écrit que des températures maximales de 36 à 40 °C sont attendues du jour de Noël au dimanche 27 décembre dans le Cap-Nord et une partie du Cap-Occidental. Thobela nomme le district de Namakwa, ainsi que la West Coast, la ville du Cap, le Cape Winelands et le Central Karoo. Le Saws demande de limiter l’exposition au soleil, de s’hydrater, et de protéger les personnes vulnérables.

Nelson Mandela Bay est annoncé autour de 23 °C sur la côte et 25 °C plus à l’intérieur. eThekwini est annoncé autour de 22 °C, plutôt nuageux avec des éclaircies.

## Sur la route

Le Saws demande aux automobilistes de consulter prévisions et alertes avant un long trajet, de ne jamais traverser une eau en mouvement, de réduire la vitesse sous la pluie, de se méfier de la visibilité, et de ne pas laisser enfants, personnes âgées ou animaux dans un véhicule fermé par forte chaleur. Thobela rappelle que le temps peut changer vite.

## Ce qui reste ouvert

Le chiffre de 40 °C est celui annoncé par Daily Maverick et le Saws pour l’intérieur occidental. Une prévision peut être révisée. La photographie associée montre Springbok, dans le district de Namakwa nommé par le bulletin : c’est une image de lieu, pas le temps du jour de Noël.

## Sources

Daily Maverick, « FESTIVE FORECAST: Scorching heat in the west, thunderstorms inland — what to expect this Christmas », 23 décembre 2026. https://www.dailymaverick.co.za/article/2026-12-23-scorching-heat-in-the-west-thunderstorms-inland-what-to-expect-this-christmas/`,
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
    body: `## Une ville de pierre, pas une énigme importée

Le bien « Great Zimbabwe National Monument » est inscrit au patrimoine mondial depuis 1986, au titre des critères (i), (iii) et (vi). La fiche le situe à environ 30 kilomètres de Masvingo, dans le lowveld, vers 1 100 mètres d’altitude. Elle indique une construction entre 1100 et 1450, sur près de 800 hectares, divisée en trois groupes : les ruines de la colline, la Grande Enceinte et les ruines de la vallée. La description courte de l’UNESCO parle d’un témoignage unique de la civilisation bantoue des Shona entre le XIe et le XVe siècle, et d’un centre d’échanges déjà renommé au Moyen Âge. Elle mentionne aussi une légende ancienne qui en faisait la capitale de la reine de Saba, sans en faire un fait.

## Colline, enceinte, vallée

Selon la synthèse, les ruines de la colline forment une masse granitique habitée du XIe au XVe siècle, avec de nombreuses couches d’occupation. Des blocs de granite délimitent des enceintes accessibles par des passages étroits, en partie couverts. Cette acropole est généralement considérée comme une cité royale. L’enceinte occidentale est pensée comme la résidence de chefs successifs. L’enceinte orientale, où six montants de stéatite surmontés d’oiseaux ont été trouvés, est considérée comme ayant eu un usage rituel.

La Grande Enceinte, de forme elliptique, se trouve au sud des collines et date du XIVe siècle. Elle est bâtie en blocs de granite taillés, posés en assises régulières, et contient des cases en daga, un espace communautaire et un passage vers une haute tour conique. Le daga est un mélange de sable granitique et d’argile. Dans chaque espace communautaire, d’autres murs marquent l’aire de chaque famille, généralement une cuisine, deux cases et une cour.

Les ruines de la vallée sont des ensembles d’habitation dispersés, datés du XIXe siècle. Beaucoup de constructions y sont en brique ; des murs de pierre sèche isolent chaque ensemble. La fiche parle d’un haut niveau de savoir-faire, avec des décors en chevrons et en damier.

## Une capitale, un commerce, un abandon

La recherche citée par l’UNESCO dit que Grand Zimbabwe a été fondé au XIe siècle, sur un site peu habité à la préhistoire, par une population bantoue de l’âge du fer, les Shona. Au XIVe siècle, c’était la principale ville d’un État étendu sur des plateaux riches en or ; sa population dépassait 10 000 habitants. Vers 1450, la capitale a été abandonnée, parce que l’arrière-pays ne pouvait plus nourrir une ville trop peuplée et à cause de la déforestation. La migration a profité à Khami. En 1505, quand les Portugais s’installent à Sofala, la région est partagée entre les royaumes rivaux de Torwa et de Mwene-Mutapa.

Les fouilles ont livré des perles de verre et de la porcelaine de Chine et de Perse, ainsi que de l’or et des monnaies arabes de Kilwa, témoignant d’un commerce ancien avec l’extérieur. Tessons et objets de fer éclairent aussi l’agriculture et l’élevage. Une croix de granite monumentale, sur un lieu encore tenu pour sacré, illustre un contact avec des missionnaires.

## Ce que le nom dit, et ce que la nation en a fait

Le mot shona Zimbabwe signifie, selon la fiche, la maison de pierre. Les oiseaux de Zimbabwe, figurines de stéatite, témoignent d’un usage cultuel du site, de l’ancien temps jusqu’à aujourd’hui. Le critère (vi) rappelle que la nation zimbabwéenne s’est identifiée à cet ensemble et a pris l’oiseau de stéatite pour emblème. Le critère (i) parle d’une réalisation artistique unique, qui a frappé voyageurs africains et européens depuis le Moyen Âge.

## Limites

Les attributions « résidence de chefs » et « usage rituel » sont celles de la synthèse UNESCO, formulées avec prudence. Les dates 1100-1450 sont celles de cette fiche. La photographie montre le site ; elle n’illustre pas un événement d’actualité.

## Sources

UNESCO World Heritage Centre, Great Zimbabwe National Monument, https://whc.unesco.org/en/list/364. Fiche consultée le 27 décembre 2026.`,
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
    body: `## Une tour de 17 mètres dans la capitale de Gao

La fiche UNESCO du Tombeau des Askia, inscrite en 2004 selon les critères (ii), (iii) et (iv), situe le site dans la ville de Gao. Elle énumère la tour pyramidale, deux mosquées à toit plat, la nécropole et la place de pierre blanche. Elle indique que la structure pyramidale, haute de 17 mètres, a été construite par Askia Mohamed, empereur du Songhaï, en 1495. L’ensemble a été édifié lorsque Gao devint capitale et après qu’Askia Mohamed, de retour de La Mecque, eut fait de l’islam la religion officielle de l’empire.

La description courte relie le monument à la puissance et à la richesse d’un empire qui a prospéré aux XVe et XVIe siècles grâce au contrôle du commerce transsaharien, notamment du sel et de l’or. Elle y voit aussi un exemple des traditions monumentales de construction en terre du Sahel ouest-africain.

## Un lieu encore en usage

La synthèse présente le tombeau comme un exemple de l’adaptation des traditions locales aux exigences de l’islam, et comme le vestige le plus important et le mieux conservé de l’empire songhaï. Elle souligne la forme tombeau-minaret, les salles de prière, le cimetière et l’espace d’assemblée, toujours en usage. Le style est dit soudano-sahélien, avec des formes arrondies et un enduit renouvelé après les pluies rares mais violentes. La forme pyramidale, la fonction de minaret central et la longueur des bois de l’échafaudage permanent donnent au monument ses traits distinctifs.

Le critère (ii) parle d’influences nord-africaines absorbées pour créer un style propre au Sahel. Le critère (iii) en fait un vestige de l’empire qui a dominé le Sahel et le commerce transsaharien. Le critère (iv) insiste sur une architecture qui évolue par un entretien traditionnel régulier.

## Un bien en danger, toujours habité par la ville

L’UNESCO indique une inscription sur la Liste du patrimoine en péril depuis 2012. Le bien appartient à l’État malien. Il a été inscrit sur la liste nationale en 2003. Sa gestion relève d’une association créée par le préfet de Gao en 2002. Un plan de conservation 2002-2007 a été préparé dans le cadre du programme Africa 2009, avec des experts de CRAterre-ENSAG. Les objectifs de long terme cités comprennent le réaménagement du mur d’enceinte, la poursuite de l’entretien traditionnel, et un meilleur usage éducatif et touristique.

L’authenticité est dite préservée, même si des réparations ont introduit des éléments réversibles : gouttières en tôle, escaliers en ciment, bois d’échafaudage autres que le hasu, Maerua crassifolia.

## Pourquoi ce dossier

Le monument relie pouvoir politique, pratique religieuse, commerce de l’or et du sel, et savoir-faire constructif ouest-africain. Il permet de parler d’un empire, d’une capitale et d’une architecture, plutôt que d’un Sahel réduit à la seule insécurité contemporaine.

## Limites

La date de 1495, la hauteur de 17 mètres et le nom d’Askia Mohamed sont ceux de la fiche. Les détails de chantier ou une biographie complète de l’empereur ne figurent pas dans les passages retenus. La photographie publiée montre la tour ; elle est créditée, et distincte du texte UNESCO.

## Sources

UNESCO World Heritage Centre, Tomb of Askia, https://whc.unesco.org/en/list/1139. Fiche consultée le 27 décembre 2026.`,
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
    body: `## Une ville habitée depuis 250 avant notre ère

La fiche des Vieilles villes de Djenné, inscrite en 1988 selon les critères (iii) et (iv), situe Djenné à environ 130 kilomètres au sud-ouest de Mopti et 570 kilomètres au nord-est de Bamako. Elle la présente comme l’une des plus anciennes villes d’Afrique subsaharienne. La description courte dit que le site, habité depuis 250 avant J.-C., est devenu un marché et un maillon du commerce transsaharien de l’or. Aux XVe et XVIe siècles, la ville a été un foyer de diffusion de l’islam. Près de 2 000 maisons traditionnelles ont survécu, bâties sur des buttes, les toguere, pour se protéger des crues saisonnières.

## Quatre sites, dix quartiers, 48,5 hectares

Le bien en série comprend Djenné-Djeno, Hambarkétolo, Kaniana et Tonomba, ainsi que le tissu ancien de la ville actuelle, sur 48,5 hectares et dix quartiers. La synthèse dit que l’ensemble symbolise depuis longtemps la ville africaine typique et qu’il est représentatif de l’architecture islamique en Afrique subsaharienne. Elle insiste sur l’usage de la terre, la mosquée, les constructions civiles à contreforts et les maisons à façades travaillées.

Des fouilles de 1977, 1981, 1996 et 1997 sont citées. Elles auraient mis au jour une histoire remontant au IIIe siècle avant notre ère, avec une structure urbaine préislamique, des constructions circulaires ou rectangulaires en banco dit djenné ferey, des jarres funéraires, des poteries, des meules et des scories métalliques.

## Une architecture de verticalité, encore transmise

Le critère (iv) décrit une architecture marquée par l’influence marocaine de 1591, puis par l’empire toucouleur en 1862 : verticalité, contreforts, maisons à deux niveaux, soin particulier de l’entrée. La reconstruction de la mosquée en 1906-1907 a produit un monument de l’architecture religieuse locale. Les maisons monumentales conservent parfois un porche, des pilastres, et au centre le « potige », motif qui indique la porte.

L’authenticité repose selon la fiche sur l’usage encore privilégié de la terre. La transmission des techniques est confiée à la corporation des Barey, maçons de père en fils. Par l’esprit, l’accueil et la Grande Mosquée, Djenné reste dite « la ville pieuse ».

## Un bien en péril, une ville vivante

L’UNESCO indique une inscription sur la Liste du patrimoine en péril depuis 2016. Les sites archéologiques restent lisibles, mais ils sont menacés par le lessivage, l’érosion et une urbanisation non contrôlée. L’architecture de terre subit aussi des modifications : ciment, briques cuites, portes et fenêtres métalliques, disparition de décors de façade. La ville bénéficie d’un classement national et d’une mission culturelle. La Grande Mosquée, les écoles coraniques et les tombes de saints relèvent aussi d’une protection coutumière.

## Pourquoi ce dossier

Djenné permet de parler d’urbanisme, de commerce ancien, d’architecture et d’archéologie. La ville habitée et les sites fouillés sont présentés ensemble. Ce n’est pas seulement un décor de mosquée.

## Limites

Les dates de fouilles et la formule « IIIe siècle B.C. » sont celles de la fiche. Cet article ne reconstitue pas le détail des campagnes archéologiques. La photographie montre la Grande Mosquée ; le bien UNESCO est plus large que ce seul édifice.

## Sources

UNESCO World Heritage Centre, Old Towns of Djenné, https://whc.unesco.org/en/list/116. Fiche consultée le 27 décembre 2026.`,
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
    body: `## Une île aux usages successifs

La fiche de Robben Island, inscrite en 1999 selon les critères (iii) et (vi), rappelle que l’île a servi, entre le XVIIe et le XXe siècle, de prison, d’hôpital pour des groupes jugés socialement indésirables, et de base militaire. Ses bâtiments, et en particulier la prison de haute sécurité pour prisonniers politiques de la fin du XXe siècle, témoignent selon l’UNESCO du triomphe de la démocratie et de la liberté sur l’oppression et le racisme.

Parmi les vestiges cités : des carrières du XVIIe siècle, la tombe de Hadije Kramat morte en 1755, des bâtiments administratifs du XIXe siècle dont une chapelle et un presbytère, un petit phare, l’église des lépreux — seul reste d’une léproserie —, des structures militaires abandonnées de la Seconde Guerre mondiale autour du port, et la prison de haute sécurité de l’apartheid commencée dans les années 1960.

## La valeur symbolique, selon la fiche

La synthèse place la valeur symbolique de l’île dans cette histoire sombre, puis dans sa fin : dans les années 1990, le régime d’apartheid a été rejeté par le peuple sud-africain, et les prisonniers politiques ont recouvré la liberté après de longues années. Le critère (iii) dit que les bâtiments témoignent de cette histoire sombre. Le critère (vi) parle du triomphe de l’esprit humain, de la liberté et de la démocratie sur l’oppression.

L’authenticité est dite totale, précisément parce que l’île a changé d’usage sans effort conscient de conservation figée. Les couches successives racontent son histoire depuis le début du XVIIe siècle.

## Un musée, plus de 700 sites, une pression de visiteurs

L’île a été déclarée monument national en 1996, puis protégée comme site du patrimoine national. La gestion relève du Robben Island Museum Council. La fiche note plus de 700 bâtiments et sites dans la base de données de l’île. Ceux qui ne sont ni occupés ni utilisés sont vulnérables. L’entretien des routes a été faible après le départ du Department of Correctional Services. La hausse du nombre de visiteurs pèse sur les ressources naturelles et bâties. Les budgets ont plus facilement financé de grands travaux que l’entretien préventif.

## Lecture

Robben Island est un lieu de violence d’État. Le traiter seulement comme une prison effacerait la libération que la fiche place au centre de sa valeur universelle. Le dossier retient les deux : la fonction carcérale, et la sortie de cette fonction. La fiche anglaise consultée ici ne nomme pas Nelson Mandela ; d’autres notices, dont une notice japonaise liée depuis la même page UNESCO, le font. Cet article s’en tient à la synthèse d’Outstanding Universal Value.

## Limites

La synthèse ne donne pas ici la liste des prisonniers ni le détail des procès. Ces éléments demanderaient d’autres archives. La photographie montre un mur et un mirador ; elle ne représente pas une personne nommée.

## Sources

UNESCO World Heritage Centre, Robben Island, https://whc.unesco.org/en/list/916. Fiche consultée le 27 décembre 2026.`,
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
    body: `## Onze églises, un haut lieu encore vivant

La fiche des Rock-Hewn Churches de Lalibela, inscrite en 1978 selon les critères (i), (ii) et (iii), situe le bien dans une région montagneuse du cœur de l’Éthiopie, à quelque 645 kilomètres d’Addis-Abeba. Elle parle de onze églises monolithiques médiévales taillées dans la roche. La description courte présente Lalibela comme un haut lieu du christianisme éthiopien, encore aujourd’hui lieu de pèlerinage et de dévotion, près d’un village traditionnel aux maisons circulaires.

## Attribution, groupes, technique

La construction est attribuée au roi Lalibela, qui aurait entrepris au XIIe siècle une « Nouvelle Jérusalem » après que des conquêtes musulmanes eurent interrompu les pèlerinages chrétiens vers la Terre sainte. La fiche note que Lalibela a prospéré après le déclin de l’empire d’Aksoum.

Elle distingue un groupe au nord de la rivière Jordan : Biete Medhani Alem, Biete Mariam, Biete Maskal, Biete Denagel, Biete Golgotha Mikael. Au sud : Biete Amanuel, Biete Qeddus Mercoreus, Biete Abba Libanos, Biete Gabriel Raphael, Biete Lehem. La onzième, Biete Ghiorgis, est isolée, reliée par un système de tranchées.

Les églises n’ont pas été bâties de façon traditionnelle : elles ont été creusées dans des blocs monolithiques, puis taillées pour former portes, fenêtres, colonnes, étages et toits. Un réseau de fossés de drainage, de tranchées et de passages cérémoniels complète l’ensemble, certains ouvrant sur des grottes d’ermites et des catacombes. Biete Medhani Alem, à cinq nefs, est tenue pour la plus grande église monolithique du monde. Biete Ghiorgis a un plan en croix remarquable. La plupart auraient servi d’églises dès l’origine ; Biete Mercoreos et Biete Gabriel Raphael auraient pu être d’anciennes résidences royales. Plusieurs intérieurs portent des peintures murales.

## Un village, un pèlerinage, une conservation fragile

Près des églises, le village de Lalibela a des maisons rondes à deux niveaux, en pierre rouge locale, les Lasta Tukuls. Le site est un foyer de pèlerinage pour les chrétiens coptes depuis le XIIe siècle. Dans Biete Golgotha se trouvent des répliques du tombeau du Christ, de celui d’Adam, et de la crèche de la Nativité. La ville sainte est devenue un substitut de Jérusalem et de Bethléem.

La fiche décrit aussi des menaces : fossés de drainage longtemps comblés, dégâts d’eau, état critique de plusieurs monuments, risque d’effondrement à Biete Amanuel, dégradation des peintures, sculptures endommagées, abris temporaires qui protègent mais changent la vue, constructions nouvelles autour du site. Le site reste vivant : une large communauté de prêtres et de moines, des pèlerins aux grandes fêtes du calendrier chrétien éthiopien.

## Lecture

Lalibela est un fait d’histoire religieuse et technique éthiopienne. Le dossier met en avant le travail de la pierre, l’organisation du site et la continuité d’un paysage chrétien, sans faire de l’Éthiopie un simple arrière-plan de famine ou de guerre.

## Limites

L’attribution au roi Lalibela et le motif de la Nouvelle Jérusalem sont ceux de la fiche UNESCO, qui les présente comme une tradition d’attribution. Cet article ne tranche pas les débats d’historiens au-delà de cette source. La photographie montre Bete Giyorgis.

## Sources

UNESCO World Heritage Centre, Rock-Hewn Churches, Lalibela, https://whc.unesco.org/en/list/18. Fiche consultée le 27 décembre 2026.`,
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
    body: `## Un parc de 25 kilomètres carrés dans le nord d’Haïti

La fiche du National History Park – Citadel, Sans Souci, Ramiers, inscrite en 1982 selon les critères (iv) et (vi), situe le bien dans le nord d’Haïti, entre plaines côtières et intérieur montagneux. La synthèse indique que le parc a été créé par décret présidentiel en 1978 et couvre 25 kilomètres carrés. Il comprend le palais de Sans-Souci et ses annexes, la Citadelle Henry et le site des Ramiers. Pour l’UNESCO, ce sont des symboles universels de liberté : les premiers monuments construits par d’anciens esclaves ayant conquis leur liberté. Pour les Haïtiens, ce sont les premiers monuments de leur indépendance.

## 1804, Dessalines, Christophe

La fiche date ces monuments du début du XIXe siècle, après la proclamation de l’indépendance. Elle rappelle que le 1er janvier 1804, après quatorze ans de lutte, Jean-Jacques Dessalines proclama la République indépendante d’Haïti. Dessalines confia au général Henri Christophe la construction d’une forteresse sur le pic Laferrière pour protéger la jeune république. La Citadelle Henry, à 970 mètres, est décrite comme un exemple de génie militaire du début du XIXe siècle. Les plans sont attribués au Haïtien Henry Barré, avec un rôle prépondérant probable de Christophe dans leur conception.

La citadelle, d’environ un hectare, est un vaste quadrilatère de quatre bâtiments protégés par quatre tours, autour d’une cour centrale, avec batteries, casernes, citernes et murs colossaux. Elle peut abriter une garnison de 2 000 hommes, 5 000 si nécessaire.

## Royaume du Nord, palais, ruine

À la mort de Dessalines en 1806, la république se divise : le sud gouverné par Pétion, le nord où Christophe se proclame roi en 1811. La citadelle, conçue comme monument de défense de la liberté, est maintenue comme forteresse et inaugurée en 1813. Au même moment, le roi Christophe, Henri Ier, fait construire au pied de la route d’accès, près de Milot, le palais de Sans-Souci. L’ensemble, d’environ huit hectares, comprend la résidence royale, le Conseil d’État, le palais des ministères, la Monnaie, une bibliothèque, la résidence du prince héritier, écuries, casernes, prisons, arsenal, ateliers, hôpital. Jardins, bassins et fontaines l’ornent. Inauguré en 1813, le palais est pillé à la mort du roi en 1820, puis gravement endommagé par le séisme de 1842. Il reste une ruine cohérente, avec un escalier baroque, des terrasses classiques, des jardins en gradins, des canaux inspirés de Versailles.

Le site des Ramiers est un petit plateau avec des sous-fondations et des pans de murs, protégé par des redoutes, offrant une vue sur la silhouette de la citadelle.

## Révolution, abolition, premier État issu d’une révolte d’esclaves

La fiche relie ces monuments à la révolte des esclaves, à l’abolition de 1793, confirmée par la Convention le 4 février 1794, puis à l’indépendance de 1804. Le nom « Haïti » reprend l’ancien nom taïno de l’île. Depuis lors, Haïti demeure le premier État au monde issu d’une révolte d’esclaves. Le critère (vi) dit que la république éphémère de Dessalines a une portée universelle : c’est le premier État fondé à l’époque contemporaine par des esclaves noirs ayant gagné leur liberté.

## Limites

Les formulations « premier » monument de l’indépendance sont celles de la synthèse UNESCO. Le parc est menacé, selon la fiche, par la déforestation, l’agriculture de subsistance, le manque de gestion centrale et l’urbanisation illégale de Milot et Dondon. La photographie montre la Citadelle, pas l’ensemble du parc.

## Sources

UNESCO World Heritage Centre, National History Park – Citadel, Sans Souci, Ramiers, https://whc.unesco.org/en/list/180. Fiche consultée le 27 décembre 2026.`,
  }),
];
