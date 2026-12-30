
import { readFile } from "node:fs/promises";
import { parseArgs } from "node:util";
import { join, isAbsolute } from "node:path";

// Récupérer les arguments
const { values, positionals } = parseArgs({
    options: {
        uppercase: {
            type: "boolean"
        },
        stats: {
            type: "boolean"
        },
        help: {
            type: "boolean"
        }
    },
    allowPositionals: true
});

// Transformer le texte
function formatContent(content, options) {
    if (options.uppercase) {
        return content.toUpperCase();
    }

    return content;
}

// Afficher les statistiques
function showStats(content) {
    const lines = content.split("\n").length;
    const words = content.trim().split(/\s+/).filter(Boolean).length;
    const characters = content.length;

    console.log("Nombre de lignes :", lines);
    console.log("Nombre de mots :", words);
    console.log("Nombre de caractères :", characters);
}

// Afficher l'aide
function showHelp() {
    console.log("Commandes disponibles :");
    console.log("node cli.js <fichier> : lire un fichier");
    console.log("--uppercase : afficher en majuscules");
    console.log("--stats : afficher les statistiques");
    console.log("--help : afficher l'aide");
}

// Fonction principale
async function main() {

    // Afficher l'aide
    if (values.help) {
        showHelp();
        return;
    }

    // Récupérer le nom du fichier
    const filename = positionals[0];

    if (!filename) {
        console.log("Usage : node cli.js <fichier> [--uppercase] [--stats]");
        return;
    }

    // Construire le chemin du fichier
    const filePath = isAbsolute(filename)
        ? filename
        : join(import.meta.dirname, filename);

    try {
        // Lire le fichier
        const content = await readFile(filePath, "utf8");

        // Afficher le contenu
        console.log(formatContent(content, values));

        // Afficher les statistiques si demandé
        if (values.stats) {
            showStats(content);
        }

    } catch (error) {

        if (error.code === "ENOENT") {
            console.error("Fichier introuvable :", filename);
        } else {
            console.error(error.message);
        }

        process.exitCode = 1;
    }
}

// Lancer le programme
await main();
