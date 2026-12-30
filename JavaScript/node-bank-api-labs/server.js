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
