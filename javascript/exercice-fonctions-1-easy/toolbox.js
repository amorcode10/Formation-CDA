// Prix (TTC)

function calculateTtc(priceHt, vatRate) {
    return priceHt + (priceHt * vatRate);
}

let priceHt = 100;
let vatRate = 0.2;

console.log(calculateTtc(priceHt, vatRate));

// Age 

function isAdult(age) {
    return age >= 18;
}

let age = 18;

console.log(isAdult(age));

// Calcul

function formatPrice(amount) {
    return amount.toFixed(2) + ' €';
}

let amount = 12.5;

console.log(formatPrice(amount));

// Initial 

function getInitials(firstName, lastName) {
    return firstName.charAt(0).toUpperCase() + lastName.charAt(0).toUpperCase();
}

let firstName = 'John';
let lastName = 'Doe';

console.log(getInitials(firstName, lastName));

// Calculatrice Prix

function printLine(label, value) {
    return label + ' : ' + value;
}

let price = 100;
let vat = 20;

console.log(printLine('Prix HT', price));
console.log(printLine('TVA', vat));
