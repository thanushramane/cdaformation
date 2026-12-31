const applyDiscount = (amount) => {
  return amount - 10;
};

const printTotal = (amount) => {
  const total = applyDiscount(amount);
  console.log(`Total : ${total} €`);
};

console.log('Bienvenue');
printTotal(50);
console.log('Au revoir');

// 1, 5, 10, 11, 6, 2, 7, 12.
// Les lignes 1 et 5 définissent les fonctions, sans les appeler.
// La ligne 6 appelle applyDiscount, donc la ligne 2 s'exécute ensuite.
