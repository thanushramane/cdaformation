const items = [3, 1, 2];
const others = [2, 3];
const n = items.length;
// A : O(n) : la boucle interne fait toujours 10 tours.
for (let i = 0; i < items.length; i++) {
  for (let j = 0; j < 10; j++) console.log(items[i] * j);
}
// B : O(log n) : la valeur est divisée par 2 à chaque tour.
let value = n;
while (value > 1) value = Math.floor(value / 2);
// C : O(n*m) au pire : includes parcourt jusqu'à m valeurs pour chaque item.
const common = [];
for (const item of items) {
  if (others.includes(item)) common.push(item);
}
// D : O(n log n) pour un tri comparatif typique ; un accumulateur serait O(n).
const smallest = items.toSorted((a, b) => a - b)[0];
// E : O(n²) : chaque paire distincte est visitée une fois.
let pairs = 0;
for (let i = 0; i < items.length; i++) {
  for (let j = i + 1; j < items.length; j++) pairs++;
}
console.log(value, common, smallest, pairs);
