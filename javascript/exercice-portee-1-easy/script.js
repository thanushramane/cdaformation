// Extrait 1 : prévu 2 puis 1. Les blocs ont chacun leur const.
{
  const a = 1;
  if (true) { const a = 2; console.log(a); }
  console.log(a);
}
// Extrait 2 : prévu var puis ReferenceError. let n'existe que dans son bloc.
try {
  if (true) { var b = 'var'; let c = 'let'; }
  console.log(b);
  console.log(c);
} catch (error) { console.log(error.name); }
// Extrait 3 : prévu undefined car var est remontée sans sa valeur.
console.log(d);
var d = 5;
// Extrait 4 : prévu TypeError, réaffectation d'une constante.
try {
  const e = 10;
  e = 20;
  console.log(e);
} catch (error) { console.log(error.name); }
// Extrait 5 : prévu [1,2,3], const interdit la réaffectation, pas la mutation.
const list = [1, 2];
list.push(3);
console.log(list);

// Partie 2 : corrections.
// TypeError: Assignment to constant variable.
let count = 0;
count = count + 1;
// SyntaxError: Identifier 'city' has already been declared.
let city = 'Paris';
city = 'Lyon';
// ReferenceError: Cannot access 'total' before initialization.
let total = 50;
console.log(total);

// Vérification avec Node : 2, 1, var, ReferenceError, undefined, TypeError, [1,2,3], 50.
// La prédiction est confirmée ; try/catch permet de continuer vers l'extrait suivant.
