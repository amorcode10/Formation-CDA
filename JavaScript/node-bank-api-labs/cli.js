// cli.js

import { transactions } from "./data/transactions.js";
import { getBalance } from "./functions/balance.js";
import { filterByCategory } from "./functions/search.js";

/**
 * Affiche les opérations d'une catégorie et leur total.
 *
 * @param {string | undefined} category - La catégorie écrite dans le terminal
 */
const printCategory = (category) => {
  if (category === undefined) {
    console.error("Usage : node cli.js <catégorie>");
    process.exitCode = 1;
    return;
  }

  const results = filterByCategory(transactions, category);
  if (results.length === 0) {
    console.error(`Aucune opération pour : ${category}`);
    process.exitCode = 1;
    return;
  }

  for (const transaction of results) {
    console.log(`${transaction.label} : ${transaction.amount} €`);
  }
  console.log(`Total : ${getBalance(results)} €`);
};

// Les deux premières cases sont le chemin de Node et celui du script
const args = process.argv.slice(2);
printCategory(args[0]);
