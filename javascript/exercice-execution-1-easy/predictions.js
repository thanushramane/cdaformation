// 1 : A C B D
console.log('A');
const sayB = () => console.log('B');
console.log('C');
sayB();
console.log('D');
// 2 : calcul, function, 10
const getDiscount = () => { console.log('calcul'); return 10; };
const first = getDiscount;
const second = getDiscount();
console.log(typeof first);
console.log(second);
// 3 : triple, triple, add, 9
const add = (a,b) => { console.log('add'); return a+b; };
const triple = n => { console.log('triple'); return n*3; };
console.log(add(triple(1),triple(2)));
// 4 : lecture de lune, trop court, lecture de soleil, soleil
const findFirstLong = words => {
  for (const word of words) {
    console.log('lecture de', word);
    if (word.length > 4) return word;
    console.log('trop court');
  }
  console.log('aucun mot long');
};
console.log(findFirstLong(['lune','soleil','étoile']));
// 5 : début, x, y, fin
start();
['x','y'].forEach(letter => console.log(letter));
console.log('fin');
function start() { console.log('début'); }

// Vérification Node : les cinq ordres correspondent aux prédictions.
