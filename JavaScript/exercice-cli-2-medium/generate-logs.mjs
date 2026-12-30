// Génère des journaux d'accès réalistes et TOUJOURS identiques (générateur pseudo-aléatoire à graine fixe)
import { mkdir, writeFile } from 'node:fs/promises';

const createRandom = (seed) => () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const random = createRandom(2026);
const pick = (items) => items[Math.floor(random() * items.length)];
const weighted = (entries) => {
    const total = entries.reduce((sum, [, weight]) => sum + weight, 0);
    let roll = random() * total;
    return entries.find(([, weight]) => (roll -= weight) < 0)[0];
};

const IPS = ['192.0.2.10', '192.0.2.24', '198.51.100.7', '198.51.100.42', '203.0.113.5', '203.0.113.77', '203.0.113.120'];
const SCANNER_IP = '185.220.101.9';
const ROUTES = [
    [['GET', '/'], 30], [['GET', '/articles'], 25], [['GET', '/articles/1'], 8], [['GET', '/articles/2'], 6],
    [['GET', '/articles/3'], 5], [['POST', '/articles'], 6], [['PATCH', '/articles/2'], 2], [['DELETE', '/articles/3'], 1],
    [['GET', '/users/1'], 4], [['POST', '/auth/login'], 8], [['GET', '/auth/me'], 5], [['GET', '/articles/99'], 3],
    [['GET', '/css/style.css'], 10], [['GET', '/js/app.js'], 10], [['GET', '/favicon.ico'], 4],
];
const SCANS = ['/.env', '/wp-login.php', '/admin', '/.git/config', '/phpmyadmin'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const pad = (n) => String(n).padStart(2, '0');

const statusFor = (method, path) => {
    if (path === '/articles/99' || path === '/favicon.ico') return 404;
    if (path === '/auth/login') return weighted([[200, 6], [401, 4]]);
    if (method === 'POST') return weighted([[201, 8], [400, 2]]);
    if (method === 'PATCH' || method === 'DELETE') return weighted([[method === 'DELETE' ? 204 : 200, 7], [403, 3]]);
    return weighted([[200, 97], [500, 3]]);
};

const lineFor = (day, ip, method, path, status, hour) => {
    const time = `${pad(day)}/${MONTHS[11]}/2026:${pad(hour)}:${pad(Math.floor(random() * 60))}:${pad(Math.floor(random() * 60))} +0100`;
    const bytes = status === 204 ? 0 : 200 + Math.floor(random() * 4800);
    const slow = path === '/articles' && random() < 0.05;
    const duration = slow ? 800 + Math.floor(random() * 1700) : 5 + Math.floor(random() * 120);
    return { sortKey: `${pad(hour)}${time.slice(15, 20)}`, text: `${ip} - - [${time}] "${method} ${path} HTTP/1.1" ${status} ${bytes} ${duration}ms` };
};

const generateDay = (day, count) => {
    const lines = [];
    for (let i = 0; i < count; i += 1) {
        const hour = weighted([[8, 4], [9, 9], [10, 12], [11, 11], [12, 6], [13, 7], [14, 12], [15, 10], [16, 9], [17, 6], [18, 3]]);
        const [method, path] = weighted(ROUTES);
        lines.push(lineFor(day, pick(IPS), method, path, statusFor(method, path), hour));
    }
    // Un robot qui scanne le serveur à 3 h du matin
    for (let i = 0; i < 40; i += 1) lines.push(lineFor(day, SCANNER_IP, 'GET', pick(SCANS), 404, 3));
    return lines.sort((a, b) => a.sortKey.localeCompare(b.sortKey)).map((line) => line.text).join('\n') + '\n';
};

await mkdir('logs', { recursive: true });
for (const [day, count] of [[15, 600], [16, 750], [17, 900]]) {
    await writeFile(`logs/access-2026-12-${day}.log`, generateDay(day, count));
}
console.log('3 fichiers générés dans logs/');