# Créer une API avec Node.js : le relevé bancaire

Ce projet part d'un relevé bancaire et le transforme, étape par étape, en une API. Il sert à pratiquer HTTP avec Node.js : méthodes, codes de statut, en-têtes, JSON et adresses. À la fin, la même API est refaite avec Express.

## Les branches

La branche `main` contient le projet fini. **Pour travailler, partez de l'étape 1.** Dans chaque branche, les étapes précédentes sont déjà faites.

| Branche | Niveau | Exercice |
| --- | --- | --- |
| [`step-1-cli`](https://github.com/ymtech-labs/node-bank-api-labs/tree/step-1-cli) | 🟢 EASY | Interroger le relevé depuis le terminal |
| [`step-2-server`](https://github.com/ymtech-labs/node-bank-api-labs/tree/step-2-server) | 🟢 EASY | Créer un premier serveur |
| [`step-3-json-api`](https://github.com/ymtech-labs/node-bank-api-labs/tree/step-3-json-api) | 🟢 EASY | Envoyer le relevé en JSON |
| [`step-4-filters`](https://github.com/ymtech-labs/node-bank-api-labs/tree/step-4-filters) | 🟡 MEDIUM | Filtrer et chercher une opération |
| [`step-5-create`](https://github.com/ymtech-labs/node-bank-api-labs/tree/step-5-create) | 🟡 MEDIUM | Ajouter une opération |
| [`step-6-accept`](https://github.com/ymtech-labs/node-bank-api-labs/tree/step-6-accept) | 🔴 HARD | Répondre en JSON ou en HTML |
| [`step-7-express`](https://github.com/ymtech-labs/node-bank-api-labs/tree/step-7-express) | 🟡 MEDIUM | Refaire l'API avec Express |

## Commencer

Il faut un compte GitHub, Git et Node.js 22 ou plus récent (`node -v` pour vérifier).

1. Cliquez sur **Fork**, en haut de cette page, et **décochez « Copy the main branch only »**. Sinon, vous n'aurez pas les étapes
2. Clonez votre copie, en remplaçant `votre-pseudo` :

```bash
git clone https://github.com/votre-pseudo/node-bank-api-labs.git
cd node-bank-api-labs
git switch step-1-cli
```

3. Ouvrez le `README.md` de la branche : il contient l'énoncé

À la fin de chaque étape, envoyez votre travail, puis changez de branche :

```bash
git add .
git commit -m "feat: complete step 1"
git push
git switch step-2-server
```

Il n'y a pas de pull request à faire.

### Si Git bloque

- **`Your local changes would be overwritten`** : faites un commit de votre travail avant de changer de branche
- **`invalid reference`** : la branche n'est pas dans votre copie. Vous avez sans doute laissé « Copy the main branch only » coché. Récupérez les étapes avec ces commandes, puis utilisez `git push -u origin HEAD` au premier envoi de chaque branche :

```bash
git remote add trainer https://github.com/ymtech-labs/node-bank-api-labs.git
git fetch trainer
git switch step-1-cli
```

- **`git push` est refusé** : vérifiez avec `git remote -v` que l'adresse contient votre pseudo

## Lancer le projet fini

```bash
npm install
npm run dev
```

Puis ouvrez `http://localhost:3000/balance`. Les étapes 1 à 6 n'ont rien à installer.

## Les routes

| Route | Réponse | Codes |
| --- | --- | --- |
| `GET /` | Un message de bienvenue | 200 |
| `GET /health` | L'état du serveur | 200 |
| `GET /transactions` | Toutes les opérations, ou une seule catégorie avec `?category=courses` | 200 |
| `GET /transactions/3` | Une opération | 200, 400, 404 |
| `POST /transactions` | Ajoute une opération | 201, 400 |
| `GET /balance` | Le solde, en JSON ou en HTML | 200 |

## Les fichiers

| Fichier | Son rôle |
| --- | --- |
| `cli.js` | Affiche une catégorie dans le terminal |
| `server.js` | Reçoit les requêtes et envoie les réponses |
| `data/transactions.js` | Le relevé : un tableau d'objets, une ligne par opération |
| `functions/` | Les calculs, les recherches, les vérifications et la page HTML. Ces fonctions ne connaissent pas HTTP |

Dans les étapes 4 à 7, le dossier `lib` contient les fonctions qui servent au serveur `node:http`. Express les remplace.

## Les corrections

Cherchez d'abord **sans** ouvrir la correction. Plusieurs solutions sont possibles : si la vôtre donne le même résultat, elle est bonne.

### Étape 1

**Interroger le relevé depuis le terminal**

<details>
<summary>Voir la correction</summary>

Les deux premières cases de `process.argv` sont le chemin de Node et celui du script. Vos arguments commencent donc à la case 2.

```js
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
```

</details>

### Étape 2

**Créer un premier serveur**

<details>
<summary>Voir la correction</summary>

Chaque réponse est suivie de `return`. Si aucune route ne correspond, on arrive au 404.

```js
// server.js

import { createServer } from "node:http";

const PORT = 3000;

const server = createServer((req, res) => {
  console.log(req.method, req.url);

  if (req.url === "/") {
    res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Bienvenue sur l'API du relevé bancaire");
    return;
  }

  if (req.url === "/health") {
    res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("OK");
    return;
  }

  res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
  res.end("Page introuvable");
});

server.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});
```

</details>

### Étape 3

**Envoyer le relevé en JSON**

<details>
<summary>Voir la correction</summary>

`sendJson` évite de répéter les deux mêmes lignes dans chaque route.

```js
// lib/send-json.js

/**
 * Envoie une réponse au format JSON.
 *
 * @param {Object} res - La réponse du serveur
 * @param {number} statusCode - Le code de statut, par exemple 200
 * @param {any} data - La donnée à envoyer
 */
export const sendJson = (res, statusCode, data) => {
  res.writeHead(statusCode, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data));
};
```

Dans `server.js` :

```js
if (req.method !== "GET") {
  res.setHeader("Allow", "GET");
  sendJson(res, 405, { error: "Méthode non autorisée" });
  return;
}
```

```js
if (req.url === "/transactions") {
  sendJson(res, 200, transactions);
  return;
}

if (req.url === "/balance") {
  sendJson(res, 200, { balance: getBalance(transactions) });
  return;
}
```

Le fichier complet : [`server.js`](https://github.com/ymtech-labs/node-bank-api-labs/blob/step-4-filters/server.js).

</details>

### Étape 4

**Filtrer et chercher une opération**

<details>
<summary>Voir la correction</summary>

`pathname` ne contient pas les paramètres. `searchParams.get` renvoie `null` quand le paramètre est absent.

Dans `functions/search.js` :

```js
export const findById = (transactions, id) =>
  transactions.find((transaction) => transaction.id === id);
```

Dans `server.js`, avec `const TRANSACTION_PATH = "/transactions/";` en haut du fichier :

```js
const url = new URL(`http://localhost${req.url}`);
const pathname = url.pathname;
```

```js
if (pathname === "/transactions") {
  const category = url.searchParams.get("category");
  if (category === null) {
    sendJson(res, 200, transactions);
    return;
  }
  sendJson(res, 200, filterByCategory(transactions, category));
  return;
}

if (pathname.startsWith(TRANSACTION_PATH)) {
  const id = Number(pathname.slice(TRANSACTION_PATH.length));
  if (!Number.isInteger(id) || id < 1) {
    sendJson(res, 400, { error: "Identifiant invalide" });
    return;
  }

  const transaction = findById(transactions, id);
  if (transaction === undefined) {
    sendJson(res, 404, { error: "Opération introuvable" });
    return;
  }
  sendJson(res, 200, transaction);
  return;
}
```

Le fichier complet : [`server.js`](https://github.com/ymtech-labs/node-bank-api-labs/blob/step-5-create/server.js).

</details>

### Étape 5

**Ajouter une opération**

<details>
<summary>Voir la correction</summary>

L'opération disparaît au redémarrage, car elle n'existe que dans la mémoire du programme. Pour la garder, il faudrait l'écrire dans un fichier ou une base de données.

Dans `functions/validation.js` :

```js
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
```

Dans `server.js` :

```js
const createTransaction = (res, body) => {
  if (body === undefined) {
    sendJson(res, 400, { error: "JSON invalide" });
    return;
  }

  const errors = getTransactionErrors(body);
  if (errors.length > 0) {
    sendJson(res, 400, { errors: errors });
    return;
  }

  // On ne garde que les champs attendus, même si le client en envoie d'autres
  const transaction = {
    id: transactions.at(-1).id + 1,
    label: body.label,
    category: body.category,
    amount: body.amount,
  };
  transactions.push(transaction);

  res.setHeader("Location", `${TRANSACTION_PATH}${transaction.id}`);
  sendJson(res, 201, transaction);
};
```

```js
if (req.method === "POST" && pathname === "/transactions") {
  readJsonBody(req, (body) => {
    createTransaction(res, body);
  });
  return;
}

if (req.method !== "GET") {
  res.setHeader("Allow", pathname === "/transactions" ? "GET, POST" : "GET");
  sendJson(res, 405, { error: "Méthode non autorisée" });
  return;
}
```

Le fichier complet : [`server.js`](https://github.com/ymtech-labs/node-bank-api-labs/blob/step-6-accept/server.js).

</details>

### Étape 6

**Répondre en JSON ou en HTML**

<details>
<summary>Voir la correction</summary>

Le navigateur exécutait le `<script>` reçu dans le libellé. Une fois transformé par `escapeHtml`, il s'affiche comme un simple texte.

Dans `functions/report.js` :

```js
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
```

Dans `server.js` :

```js
if (pathname === "/balance") {
  // La même adresse a deux formats : le cache doit en tenir compte
  res.setHeader("Vary", "Accept");

  const accept = req.headers.accept ?? "";
  if (accept.includes("text/html")) {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(renderReport(transactions));
    return;
  }
  sendJson(res, 200, { balance: getBalance(transactions) });
  return;
}
```

Le fichier complet : [`server.js`](https://github.com/ymtech-labs/node-bank-api-labs/blob/step-7-express/server.js).

</details>

### Étape 7

**Refaire l'API avec Express**

<details>
<summary>Voir la correction</summary>

Express s'occupe de l'aiguillage, de la lecture du corps et de l'envoi du JSON. La vérification des données et les calculs restent votre travail.

```js
// server.js

import express from "express";
import { transactions } from "./data/transactions.js";
import { getBalance } from "./functions/balance.js";
import { renderReport } from "./functions/report.js";
import { filterByCategory, findById } from "./functions/search.js";
import { getTransactionErrors } from "./functions/validation.js";

const PORT = 3000;

const app = express();

app.use((req, res, next) => {
  console.log(req.method, req.url);
  next();
});

app.use(express.json());

app.get("/", (req, res) => {
  res.type("text/plain").send("Bienvenue sur l'API du relevé bancaire");
});

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.get("/transactions", (req, res) => {
  const category = req.query.category;
  if (category === undefined) {
    res.json(transactions);
    return;
  }
  res.json(filterByCategory(transactions, category));
});

app.get("/transactions/:id", (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) {
    res.status(400).json({ error: "Identifiant invalide" });
    return;
  }

  const transaction = findById(transactions, id);
  if (transaction === undefined) {
    res.status(404).json({ error: "Opération introuvable" });
    return;
  }
  res.json(transaction);
});

app.post("/transactions", (req, res) => {
  const body = req.body;
  // Sans l'en-tête Content-Type: application/json, Express ne lit pas le corps
  if (body === undefined) {
    res.status(400).json({ error: "JSON invalide" });
    return;
  }

  const errors = getTransactionErrors(body);
  if (errors.length > 0) {
    res.status(400).json({ errors: errors });
    return;
  }

  // On ne garde que les champs attendus, même si le client en envoie d'autres
  const transaction = {
    id: transactions.at(-1).id + 1,
    label: body.label,
    category: body.category,
    amount: body.amount,
  };
  transactions.push(transaction);
  res.status(201).location(`/transactions/${transaction.id}`).json(transaction);
});

app.get("/balance", (req, res) => {
  // Express choisit le format selon l'en-tête Accept, et ajoute Vary tout seul
  res.format({
    "application/json": () => {
      res.json({ balance: getBalance(transactions) });
    },
    "text/html": () => {
      res.send(renderReport(transactions));
    },
  });
});

// Aucune route n'a répondu : mauvaise méthode, ou adresse inconnue
app.use((req, res) => {
  if (req.method !== "GET") {
    res.set("Allow", req.path === "/transactions" ? "GET, POST" : "GET");
    res.status(405).json({ error: "Méthode non autorisée" });
    return;
  }
  res.status(404).json({ error: "Route introuvable" });
});

// Express reconnaît un gestionnaire d'erreurs à ses quatre paramètres
app.use((error, req, res, next) => {
  if (error.type === "entity.parse.failed") {
    res.status(400).json({ error: "JSON invalide" });
    return;
  }
  console.error(error);
  res.status(error.status ?? 500).json({ error: "La requête n'a pas pu être traitée" });
});

app.listen(PORT, (error) => {
  if (error) {
    throw error;
  }
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});
```

</details>
