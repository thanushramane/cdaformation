function calculateTtc(priceHt, vatRate = 0.2) { return priceHt * (1 + vatRate); }
function isAdult(age) { return age >= 18; }
function formatPrice(amount) { return amount.toFixed(2) + ' €'; }
function getInitials(firstName, lastName) { return firstName[0].toUpperCase() + '.' + lastName[0].toUpperCase() + '.'; }
function printLine(label, value) { console.log(label + ' : ' + value); }

const calculateTtcArrow = (priceHt, vatRate = 0.2) => priceHt * (1 + vatRate);
const isAdultArrow = age => age >= 18;
const formatPriceArrow = amount => amount.toFixed(2) + ' €';
const getInitialsArrow = (firstName, lastName) => firstName[0].toUpperCase() + '.' + lastName[0].toUpperCase() + '.';
const printLineArrow = (label, value) => { console.log(label + ' : ' + value); };
console.log(calculateTtc(100), calculateTtcArrow(50, .1));
console.log(isAdult(17), isAdultArrow(18));
console.log(formatPrice(12.5), formatPriceArrow(8));
console.log(getInitials('lina','martin'), getInitialsArrow('thanush','ramane'));
printLine('Prix', 12);
printLineArrow('Quantité', 3);
printLine('Total', formatPrice(calculateTtc(49.9)));
const returned = printLine('Test', 1);
console.log(returned); // undefined : printLine ne renvoie aucune valeur.
