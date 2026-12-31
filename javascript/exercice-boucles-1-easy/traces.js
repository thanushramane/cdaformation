// Prédictions : total 4, 11, 13.
let total = 0;
for (const number of [4, 7, 2]) {
  total += number;
  console.log(total);
}
// Prédictions : 10, 5, 2, 1 ; quatre tours.
let value = 20;
let steps = 0;
while (value > 1) {
  value = Math.floor(value / 2);
  steps++;
  console.log(value);
}
console.log(steps);
// Prédictions : ab, ac, bc.
const letters = ['a', 'b', 'c'];
for (let i = 0; i < letters.length; i++) {
  for (let j = i + 1; j < letters.length; j++) {
    console.log(letters[i] + letters[j]);
  }
}
// Prédictions : rouge 1, bleu 1, rouge 2.
const counts = {};
for (const color of ['red', 'blue', 'red']) {
  counts[color] = (counts[color] || 0) + 1;
  console.log(color, counts[color]);
}

// Vérification Node : les quatre traces correspondent aux prédictions.
