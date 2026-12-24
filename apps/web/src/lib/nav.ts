export const mainNav = [
  { href: "/", label: "Accueil" },
  { href: "/documentaires", label: "Documentaires" },
  { href: "/cinema", label: "Cinéma" },
  { href: "/histoire", label: "Histoire" },
  { href: "/actualites", label: "Actualités" },
  { href: "/caraibes-antilles", label: "Caraïbes" },
  { href: "/archives", label: "Archives" },
  { href: "/a-propos", label: "À propos" },
] as const;

export const homeCategories = [
  { href: "/documentaires", label: "Documentaires" },
  { href: "/histoire?categorie=memoires-collectives", label: "Mémoires collectives" },
  { href: "/diasporas", label: "Afrique & diasporas" },
  { href: "/histoire?categorie=patrimoines-et-cultures", label: "Cultures" },
  { href: "/histoire?categorie=resistances-et-luttes", label: "Résistances" },
  { href: "/archives", label: "Archives vivantes" },
] as const;

export const histoireCategories = [
  { slug: "civilisations-africaines", label: "Civilisations africaines" },
  { slug: "personnalites-oubliees", label: "Personnalités oubliées" },
  { slug: "resistances-et-luttes", label: "Résistances et luttes" },
  { slug: "afrique-precoloniale", label: "Afrique précoloniale" },
  { slug: "colonisation-decolonisation", label: "Colonisation et décolonisation" },
  { slug: "diasporas-africaines", label: "Diasporas africaines" },
  { slug: "memoires-collectives", label: "Mémoires collectives" },
  { slug: "patrimoines-et-cultures", label: "Patrimoines et cultures" },
] as const;

export const actualiteCategories = [
  "Politique",
  "Géopolitique",
  "Économie",
  "Société",
  "Culture",
  "Sciences et technologies",
  "Diasporas",
] as const;
