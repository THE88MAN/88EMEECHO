/** Campagne Ulule vérifiée le 24 décembre 2026. Aucun chiffre n’est repris ici. */

export const ULULE_CAMPAIGN_URL = "https://fr.ulule.com/88emeecho/";
export const ULULE_COMING_SOON_URL = "https://fr.ulule.com/88emeecho/coming-soon/";

/**
 * Les deux pages publiques affichent « Lancement imminent » et
 * « Me prévenir du lancement ». Aucun montant, objectif ni compteur
 * n’était lisible. La campagne n’est donc pas traitée comme ouverte.
 */
export const ULULE_CAMPAIGN_OPEN = false;

export const ULULE_BUTTON_LABEL = ULULE_CAMPAIGN_OPEN
  ? "SOUTENIR LE 88ÈME ÉCHO"
  : "ÊTRE INFORMÉ DU LANCEMENT";

export const ULULE_BUTTON_HREF = ULULE_CAMPAIGN_OPEN
  ? ULULE_CAMPAIGN_URL
  : ULULE_COMING_SOON_URL;

export const ULULE_TRUST_LINE =
  "Un geste de confiance qui donne du sens et de la force au combat.";
