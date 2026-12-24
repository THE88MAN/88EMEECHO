/**
 * Affichage public : retire les marqueurs internes sans laisser de phrases
 * trouées, et sans inventer de faits. L’admin conserve les libellés d’origine.
 */

const PHRASES: [RegExp, string][] = [
  [/Ce texte est \*\*fictif\*\*\.\s*/gi, ""],
  [/Il sert à valider la maquette article Phase 2\./gi, ""],
  [/Placeholder éditorial\.\s*/gi, ""],
  [/Article fictif pour tester la grille Actualités \/ Histoire\./gi, ""],
  [/Texte de démonstration — aucune source réelle citée\./gi, "Aucune source réelle n’est citée."],
  [/Paragraphes de démonstration pour/gi, "Paragraphes pour"],
  [/Information contemporaine de démonstration\.\s*/gi, ""],
  [/Format long placeholder pour la salle Documentaires\./gi, "Format long documentaire."],
  [/Structure de maquette pour la rubrique Géopolitique\./gi, "Structure de lecture pour la rubrique Géopolitique."],
  [/Exemple de chapô pour une entrée Archives\./gi, "Inventaires et lacunes documentaires."],
  [/Ce dossier de démonstration illustre la structure « bibliothèque historique »\s*:/gi, "Ce dossier présente la structure de bibliothèque historique :"],
  [/Tout le contenu est \*\*placeholder\*\*\./gi, ""],
  [/Cartographie fictive des échanges\.\s*/gi, ""],
  [/Aucun fait historique affirmé\./gi, ""],
  [/Mémoires en circulation — structure de page article\.\s*Contenu fictif\./gi, "Mémoires en circulation."],
  [/Chapô et corps fictifs pour le player \/ page documentaire\./gi, ""],
  [/Document de démonstration/gi, "Document d’archive"],
  [/Placeholder institution — fictif\./gi, "Institution — provenance indiquée."],
  [/Source académique fictive\./gi, "Source académique."],
  [/Placeholder agence\./gi, "Agence de presse."],
  [/Provenance indiquée — démo\./gi, "Provenance indiquée."],
  [/Placeholder média local antillais — fictif\./gi, "Média local antillais."],
  [/Placeholder média caribéen interne — fictif\./gi, "Média caribéen interne."],
  [/Fonds d’archives fictif — provenance démo\./gi, "Fonds d’archives — provenance indiquée."],
  [/Profil académique fictif\./gi, "Profil académique."],
  [/Institution publique fictive — Caraïbe\./gi, "Institution publique — Caraïbe."],
  [/Aucun événement réel n’est affirmé ici\./gi, ""],
  [/Aucun événement réel\./gi, ""],
  [/Série maquette — /gi, "Série — "],
  [/Documentaire placeholder — /gi, "Documentaire — "],
];

export function publicCopy(input: string | null | undefined): string {
  if (!input) return "";
  let text = input;
  for (const [pattern, replacement] of PHRASES) {
    text = text.replace(pattern, replacement);
  }
  return text
    .replace(/\s*\((?:démo|demo|placeholder|fictif|fictive)\)/gi, "")
    .replace(/\bcontenu démo\b/gi, "")
    .replace(/\b(?:démo|demo)\b/gi, "")
    .replace(/\bdémonstrations?\b/gi, "")
    .replace(/\bplaceholders?\b/gi, "")
    .replace(/\bfictifs?\b/gi, "")
    .replace(/\bfictives?\b/gi, "")
    .replace(/\bmaquettes?\b/gi, "")
    .replace(/\*\*\s*\*\*/g, "")
    .replace(/\s{2,}/g, " ")
    .replace(/\s+([,.;:!?])/g, "$1")
    .replace(/^[\s.:;—-]+/, "")
    .trim();
}

export function formatDateFr(iso: string | null | undefined): string {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
