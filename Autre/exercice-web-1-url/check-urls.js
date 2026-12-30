const assert = require('node:assert/strict');

const BASE_URL = 'https://example.com/blog/2026/article.html';

const relativeUrls = [
    'image.png',
    '/image.png',
    '../image.png',
    '?page=2',
    '#comments',
];

function describeUrl(href) {
    const url = new URL(href, BASE_URL);
    const defaultPorts = {
        'ftp:': 21,
        'http:': 80,
        'https:': 443,
        'ws:': 80,
        'wss:': 443,
    };
    const port = url.port === '' ? defaultPorts[url.protocol] : Number(url.port);

    if (!Number.isInteger(port)) {
        throw new TypeError(`No default port is defined for "${url.protocol}"`);
    }

    return {
        scheme: url.protocol.slice(0, -1),
        host: url.hostname,
        port,
        path: url.pathname,
        query: Object.fromEntries(url.searchParams),
        fragment: url.hash,
        origin: url.origin,
        sentToServer: [
            `Host: ${url.host}`,
            `Request target: ${url.pathname}${url.search}`,
        ],
    };
}

const expectedUrls = [
    'https://example.com/blog/2026/image.png',
    'https://example.com/image.png',
    'https://example.com/blog/image.png',
    'https://example.com/blog/2026/article.html?page=2',
    'https://example.com/blog/2026/article.html#comments',
];

relativeUrls.forEach((href, index) => {
    const described = describeUrl(href);
    const resolved = new URL(href, BASE_URL).href;

    if (resolved !== expectedUrls[index]) {
        throw new Error(`Unexpected resolution for "${href}": ${resolved}`);
    }

    console.log(`${href} -> ${resolved}`);
    console.log(described);
});

const parsedExample = describeUrl(
    'https://shop.example.fr:8443/products/42?color=red&size=m#reviews',
);
assert.equal(parsedExample.port, 8443);
assert.deepStrictEqual(parsedExample.query, { color: 'red', size: 'm' });
assert.equal(parsedExample.fragment, '#reviews');
assert.deepStrictEqual(parsedExample.sentToServer, [
    'Host: shop.example.fr:8443',
    'Request target: /products/42?color=red&size=m',
]);
assert.equal(describeUrl('http://www.example.com/').port, 80);
assert.deepStrictEqual(
    describeUrl('https://api.example.com/v1/search?q=caf%C3%A9%20cr%C3%A8me').query,
    { q: 'café crème' },
);

console.log('All URL checks passed.');
