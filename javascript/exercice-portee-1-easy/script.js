// Extrait 1
const a = 1;
if (true) {
    const a = 2;
    console.log(a);
}
console.log(a);

// Extrait 2
if (true) {
    var b = 'var';
    var c = 'let';
}
console.log(b);
console.log(c);

// Extrait 3
var d = 5;
console.log(d);

// Extrait 4
var e = 10;
e = 20;
console.log(e);

// Extrait 5
const list = [1, 2];
list.push(3);
console.log(list);