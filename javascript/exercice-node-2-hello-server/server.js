import { createServer } from 'node:http';

const server = createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Salut, bienvenue sur mon serveur Node.js!');
});

// Démarrage du serveur
server.listen(3000, () => {
    console.log('Serveur démarré : http://localhost:3000');
});