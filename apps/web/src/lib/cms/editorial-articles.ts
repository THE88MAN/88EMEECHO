/**
 * Articles publics construits uniquement à partir des textes réels
 * déjà présents dans le projet (charte, à propos, règles de publication).
 * Aucun fait historique, événement ou citation n’est ajouté.
 */

import type { CmsArticle } from "./types";

const PUBLISHED_AT = "2026-12-23T12:00:00Z";

export const editorialArticles: CmsArticle[] = [
  {
    id: "art-charte",
    slug: "charte-editoriale",
    title: "Charte éditoriale — LE 88ÈME ÉCHO",
    dek: "Document fondateur. Le 88ème Écho documente les événements historiques et contemporains à partir de sources vérifiables.",
    body: `## Mission

Le 88ème Écho documente les événements historiques et contemporains à partir de sources vérifiables, en privilégiant les archives, les chercheurs et les médias africains. Il refuse les récits historiques simplificateurs, les affirmations non vérifiées et la reproduction automatique des discours dominants.

## Statut

Document fondateur. Toute modification nécessite une validation humaine explicite du directeur éditorial. Aucune intelligence artificielle ni automatisation ne peut modifier ce document seule.

## Autorité finale

Le directeur éditorial conserve l’autorité finale. Aucune IA ne peut modifier seule : la charte, la liste des sources interdites, la politique de vérification, les règles de publication, les permissions administrateur.`,
    rubricSlug: "histoire",
    status: "PUBLIE",
    contentLabel: "opinion_editoriale",
    readingTimeMin: 3,
    authorName: "Rédaction",
    sourceIds: [],
    publishedAt: PUBLISHED_AT,
    updatedAt: PUBLISHED_AT,
    institutional: true,
    isDemo: false,
  },
  {
    id: "art-distinctions",
    slug: "distinctions-obligatoires",
    title: "Distinctions obligatoires",
    dek: "Chaque contenu doit permettre au lecteur de distinguer faits, informations vérifiées, interprétations, hypothèses, analyses et opinions.",
    body: `## Distinctions obligatoires

Chaque contenu doit permettre au lecteur de distinguer :

1. Faits historiques établis — établis par des preuves documentaires convergentes.
2. Informations contemporaines vérifiées — confirmées par des sources indépendantes crédibles.
3. Interprétations historiques — lectures argumentées, clairement signalées comme telles.
4. Hypothèses documentaires — pistes ouvertes, jamais présentées comme certitudes.
5. Analyses géopolitiques — analyses fondées sur des faits et déclarations documentés.
6. Opinions éditoriales — positions du média, clairement étiquetées.

## Géopolitique

Distinguer faits, déclarations officielles et interprétations. Ne jamais supposer un accord secret sans preuves. Ne jamais attribuer une intention à un État ou un dirigeant sans éléments documentés.`,
    rubricSlug: "histoire",
    status: "PUBLIE",
    contentLabel: "opinion_editoriale",
    readingTimeMin: 3,
    authorName: "Rédaction",
    sourceIds: [],
    publishedAt: PUBLISHED_AT,
    updatedAt: PUBLISHED_AT,
    institutional: true,
    isDemo: false,
  },
  {
    id: "art-sources-autorisees",
    slug: "sources-autorisees",
    title: "Sources autorisées",
    dek: "Sources journalistiques africaines locales, sources primaires africaines, et sources antillaises et caribéennes internes, évaluées.",
    body: `## Sources autorisées

Privilégier les sources journalistiques africaines locales et les sources primaires africaines, y compris lorsqu’elles publient dans une langue autre que le français : médias indépendants africains, journaux nationaux africains, agences de presse africaines, chercheurs et historiens africains, universités africaines, archives nationales africaines, institutions publiques africaines, organisations de la société civile africaine, documents officiels africains, témoignages vérifiés et contextualisés.

Une source africaine n’est pas automatiquement fiable. Évaluer crédibilité, indépendance, proximité avec les faits et qualité des preuves.

Pour les dossiers historiques, les archives primaires hors d’Afrique peuvent être utilisées lorsque leur provenance est clairement indiquée et qu’elles sont indispensables à la vérification.

## Antilles, Caraïbe et diasporas

En plus des sources africaines, privilégier les sources internes aux Caraïbes, aux Antilles et aux diasporas africaines et afro-descendantes, y compris en anglais, espagnol, portugais, créoles et néerlandais. Les sources francophones locales haïtiennes, antillaises et guyanaises restent autorisées si elles sont pertinentes et indépendantes. Ces sources sont évaluées selon crédibilité, indépendance et preuves — jamais automatiquement fiables. Les diasporas ne sont pas secondaires.

## Veille et langue

Les publications publiques restent en français. La veille porte sur les sources locales africaines et afro-diasporiques, y compris non francophones. Une source non francophone peut être utilisée si elle est interne au territoire concerné, datée et vérifiée. Ne pas reprendre une dépêche occidentale simplement republiée.

## Sources journalistiques interdites

Ne jamais utiliser comme sources éditoriales, ni reprendre leurs articles même indirectement via agrégateurs : RFI, Le Monde, Jeune Afrique, AFP, Reuters, BBC, France 24, et Nofi — interdiction totale de la marque.`,
    rubricSlug: "histoire",
    status: "PUBLIE",
    contentLabel: "opinion_editoriale",
    readingTimeMin: 4,
    authorName: "Rédaction",
    sourceIds: [],
    publishedAt: PUBLISHED_AT,
    updatedAt: PUBLISHED_AT,
    institutional: true,
    isDemo: false,
  },
  {
    id: "art-verification",
    slug: "methode-de-verification",
    title: "Méthode de vérification",
    dek: "La qualité prime sur la quantité : si rien n’est suffisamment vérifié, aucun article n’est inventé.",
    body: `## Publication et validation

Statuts éditoriaux : brouillon, à vérifier, validé, publié, correction nécessaire.

Les informations sensibles, accusations et sujets insuffisamment documentés doivent obligatoirement passer par une validation humaine. Ne jamais publier automatiquement un contenu dont la fiabilité est incertaine. La qualité prime sur la quantité : si rien n’est suffisamment vérifié, ne pas inventer d’article.

## Interdictions absolues

1. Inventer une information.
2. Inventer une citation.
3. Fabriquer une référence historique.
4. Présenter une image générée comme une photographie authentique.
5. Publier une rumeur comme un fait.
6. Modifier la ligne éditoriale sans autorisation.
7. Transformer le média en plateforme de propagande.
8. Copier automatiquement les dépêches d’autres médias.
9. Publier des accusations graves sans preuves suffisantes.
10. Supprimer silencieusement une correction historique.

## Reconstitutions visuelles

Toute image générée par intelligence artificielle doit porter la mention : « Reconstitution historique générée par intelligence artificielle. » Elle ne doit jamais être présentée comme une archive photographique.`,
    rubricSlug: "histoire",
    status: "PUBLIE",
    contentLabel: "opinion_editoriale",
    readingTimeMin: 4,
    authorName: "Rédaction",
    sourceIds: [],
    publishedAt: PUBLISHED_AT,
    updatedAt: PUBLISHED_AT,
    institutional: true,
    isDemo: false,
  },
  {
    id: "art-a-propos",
    slug: "le-media-depuis-avril-2025",
    title: "LE 88ÈME ÉCHO, média documentaire indépendant",
    dek: "Fondateur et directeur éditorial : Karamba Gassama. Le média existe depuis avril 2025.",
    body: `## Le média

LE 88ÈME ÉCHO est un média documentaire francophone indépendant. Fondateur et directeur éditorial : Karamba Gassama. Le média documente les mémoires africaines et afro-diasporiques à partir de sources vérifiables, depuis avril 2025.

## Mission

Documenter les événements historiques et contemporains en privilégiant les archives, les chercheurs et les médias africains, ainsi que les sources antillaises et caribéennes internes. Refuser les récits simplificateurs et les affirmations non vérifiées.

## Indépendance

Aucune distinction, agrément ou reconnaissance institutionnelle n’est revendiquée, faute d’obtention officielle.

## Contact

Pour proposer un témoignage, une piste documentaire ou un partenariat, la page Rejoindre est ouverte. Aucun réseau social n’est indiqué tant qu’une adresse officielle n’est pas fournie dans le projet.`,
    rubricSlug: "histoire",
    status: "PUBLIE",
    contentLabel: "opinion_editoriale",
    readingTimeMin: 2,
    authorName: "Rédaction",
    sourceIds: [],
    publishedAt: PUBLISHED_AT,
    updatedAt: PUBLISHED_AT,
    institutional: true,
    isDemo: false,
  },
];
