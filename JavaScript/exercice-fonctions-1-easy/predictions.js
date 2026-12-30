// Extrait 1
const multiply = (a, b) => {
    console.log(a * b);
};
const result = multiply(3, 4);
console.log(result);

// Extrait 2
const square = (n) => n * n;
const squareBraces = (n) => { n * n };
console.log(square(5));
console.log(squareBraces(5));

// Extrait 3
const check = (age) => {
    if (age >= 18) {
        return 'majeur';
    }
    console.log('je passe ici');
    return 'mineur';
};
console.log(check(20));
console.log(check(12));

// Extrait 4
const greet = (name = 'inconnu') => `Bonjour ${name}`;
console.log(greet());
console.log(greet('Sam'));
console.log(greet);

// Extrait 5
function add(a, b) {
    return a + b;
}
console.log(add(1, 2));

// Extrait 6
const subtract = (a, b) => a - b;
console.log(subtract(5, 2));
