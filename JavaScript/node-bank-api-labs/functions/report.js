// functions/report.js

import { getBalance } from "./balance.js";

/**
 * Remplace les caractères spéciaux du HTML, pour afficher un texte sans l'exécuter.
 *
 * @param {string} text - Le texte à afficher
 * @returns {string} Le texte sans danger
 */
const escapeHtml = (text) =>
  text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

/**
 * Construit la page HTML du relevé.
 *
 * @param {Object[]} transactions - Les opérations du relevé
 * @returns {string} La page complète
 */
export const renderReport = (transactions) => {
  const items = transactions
    .map((transaction) => `<li>${escapeHtml(transaction.label)} : ${transaction.amount} €</li>`)
    .join("\n        ");

  return `<!DOCTYPE html>
<html lang="fr">
  <head>
    <meta charset="utf-8">
    <title>Mon relevé</title>
  </head>
  <body>
    <main>
      <h1>Solde : ${getBalance(transactions)} €</h1>
      <ul>
        ${items}
      </ul>
    </main>
  </body>
</html>
`;
};
