// functions/search.js

/**
 * Garde les opérations d'une catégorie.
 *
 * @param {Object[]} transactions - Les opérations du relevé
 * @param {string} category - La catégorie à garder
 * @returns {Object[]} Un nouveau tableau, vide si rien ne correspond
 */
export const filterByCategory = (transactions, category) =>
  transactions.filter((transaction) => transaction.category === category);

/**
 * Cherche une opération par son identifiant.
 *
 * @param {Object[]} transactions - Les opérations du relevé
 * @param {number} id - L'identifiant recherché
 * @returns {Object | undefined} L'opération trouvée, ou undefined
 */
export const findById = (transactions, id) =>
  transactions.find((transaction) => transaction.id === id);
