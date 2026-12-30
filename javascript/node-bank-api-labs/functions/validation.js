// functions/validation.js

/**
 * Vérifie qu'une valeur est un texte non vide.
 *
 * @param {any} value - La valeur à vérifier
 * @returns {boolean} true si c'est un texte avec au moins un caractère visible
 */
const isFilledText = (value) => typeof value === "string" && value.trim() !== "";

/**
 * Cherche les erreurs dans une opération envoyée par le client.
 *
 * @param {Object} data - L'opération reçue
 * @returns {string[]} Les messages d'erreur, ou un tableau vide si tout va bien
 */
export const getTransactionErrors = (data) => {
  const errors = [];
  if (!isFilledText(data.label)) {
    errors.push("Le libellé est obligatoire");
  }
  if (!isFilledText(data.category)) {
    errors.push("La catégorie est obligatoire");
  }
  if (!Number.isFinite(data.amount) || data.amount === 0) {
    errors.push("Le montant doit être un nombre différent de 0");
  }
  return errors;
};
