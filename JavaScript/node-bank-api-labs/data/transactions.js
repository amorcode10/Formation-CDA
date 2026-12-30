// data/transactions.js

/**
 * Le relevé du compte : une ligne par opération.
 * Un montant négatif est une dépense, un montant positif est un revenu.
 */
export const transactions = [
  { id: 1, label: "Salaire", category: "revenus", amount: 1800 },
  { id: 2, label: "Loyer", category: "logement", amount: -650 },
  { id: 3, label: "Carrefour", category: "courses", amount: -82 },
  { id: 4, label: "Netflix", category: "loisirs", amount: -14 },
  { id: 5, label: "Carrefour", category: "courses", amount: -45 },
  { id: 6, label: "Remboursement Sam", category: "revenus", amount: 30 },
  { id: 7, label: "Cinéma", category: "loisirs", amount: -11 },
  { id: 8, label: "Boulangerie", category: "courses", amount: -6 },
];
