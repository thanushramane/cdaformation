// 1 : 12, puis undefined : pas de return.
const multiply = (a,b) => { console.log(a*b); };
console.log(multiply(3,4));
// 2 : 25, undefined : return implicite seulement sans accolades.
const square = n => n*n;
const squareBraces = n => { n*n };
console.log(square(5), squareBraces(5));
// 3 : majeur, je passe ici, mineur. return quitte la fonction.
const check = age => {
  if (age >= 18) return 'majeur';
  console.log('je passe ici');
  return 'mineur';
};
console.log(check(20));
console.log(check(12));
// 4 : Bonjour inconnu, Bonjour Sam, [Function: greet].
const greet = (name = 'inconnu') => `Bonjour ${name}`;
console.log(greet());
console.log(greet('Sam'));
console.log(greet);
// 5 : 3. La déclaration function est remontée.
console.log(add(1,2));
function add(a,b) { return a+b; }
// 6 : ReferenceError, const n'est pas encore initialisée.
try {
  console.log(subtract(5,2));
  const subtract = (a,b) => a-b;
} catch(error) { console.log(error.name); }

// Vérification Node : les résultats correspondent aux prédictions ci-dessus.
