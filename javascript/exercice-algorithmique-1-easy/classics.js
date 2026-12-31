const check = (label, actual, expected) => {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  console.log(`${ok ? '✅' : '❌'} ${label}`);
  if (!ok) process.exitCode = 1;
};

// Inverser le texte. Exemples : abc -> cba, a -> a, vide -> vide.
// Parcourir de la fin au début, ajouter les caractères.
// Temps O(n), mémoire O(n) : le résultat contient n caractères.
function reverseString(text) {
  let result = '';
  for (let i = text.length - 1; i >= 0; i--) result += text[i];
  return result;
}
function normalizeText(text) {
  return text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/g, '');
}
// Comparer les deux extrémités du texte nettoyé.
// Radar -> true, Bonjour -> false, vide -> true.
// Nettoyer puis avancer les deux indices jusqu'au milieu.
// Temps O(n), mémoire O(n) pour le texte normalisé.
function isPalindrome(text) {
  const clean = normalizeText(text);
  let left = 0;
  let right = clean.length - 1;
  while (left < right) {
    if (clean[left] !== clean[right]) return false;
    left++;
    right--;
  }
  return true;
}
// Compter les voyelles, même accentuées. Élève -> 3, rythme -> 2, vide -> 0.
// Nettoyer, parcourir, augmenter le compteur si voyelle.
// Temps O(n), mémoire O(n) pour la normalisation.
function countVowels(text) {
  let count = 0;
  for (const letter of normalizeText(text)) {
    if ('aeiouy'.includes(letter)) count++;
  }
  return count;
}
// Enlever les doublons en conservant l'ordre.
// [3,1,3] -> [3,1], [1] -> [1], [] -> [].
// Parcourir, ajouter si pas déjà dans le résultat.
// Temps O(n²) au pire (includes), mémoire O(n).
function removeDuplicatesNaive(items) {
  const result = [];
  for (const item of items) {
    if (!result.includes(item)) result.push(item);
  }
  return result;
}
// Même tâche avec un Set : [3,1,3] -> [3,1], [1] -> [1], [] -> [].
// Construire un Set, convertir en tableau.
// Temps O(n) en moyenne, mémoire O(n).
function removeDuplicates(items) {
  return [...new Set(items)];
}
// Vérifier si un entier est premier. 2 -> true, 9 -> false, -7 -> false.
// Refuser les non-entiers et n < 2, tester les diviseurs jusqu'à sqrt(n).
// Temps O(sqrt(n)), mémoire O(1).
function isPrime(n) {
  if (!Number.isInteger(n) || n < 2) return false;
  for (let divisor = 2; divisor * divisor <= n; divisor++) {
    if (n % divisor === 0) return false;
  }
  return true;
}
// Trouver minimum maximum et moyenne. [4,-2,10] -> -2,10,4 ; [2] -> 2,2,2 ; [] -> null.
// Initialiser avec le premier élément, parcourir et cumuler, diviser la somme.
// Temps O(n), mémoire O(1) : trois variables.
function getStats(numbers) {
  if (numbers.length === 0) return null;
  let min = numbers[0];
  let max = numbers[0];
  let sum = 0;
  for (const number of numbers) {
    if (number < min) min = number;
    if (number > max) max = number;
    sum += number;
  }
  return { min, max, average: sum / numbers.length };
}
check('inverse abc', reverseString('abc'), 'cba');
check('inverse a', reverseString('a'), 'a');
check('inverse vide', reverseString(''), '');
check('palindrome Radar', isPalindrome('Radar'), true);
check('palindrome accents', isPalindrome('Ésope reste ici et se repose'), true);
check('palindrome Bonjour', isPalindrome('Bonjour'), false);
check('palindrome vide', isPalindrome(''), true);
check('voyelles Élève', countVowels('Élève'), 3);
check('voyelles rythme', countVowels('rythme'), 2);
check('voyelles vide', countVowels(''), 0);
for (const fn of [removeDuplicatesNaive, removeDuplicates]) {
  check(fn.name, fn([3, 1, 3, 2, 1]), [3, 1, 2]);
  check(fn.name + ' seul', fn([1]), [1]);
  check(fn.name + ' vide', fn([]), []);
}
check('premier 2', isPrime(2), true);
check('premier 97', isPrime(97), true);
check('premier 9', isPrime(9), false);
check('premier 1', isPrime(1), false);
check('premier négatif', isPrime(-7), false);
check('premier décimal', isPrime(1.5), false);
check('stats', getStats([4,-2,10]), {min:-2,max:10,average:4});
check('stats négatives', getStats([-5,-1]), {min:-5,max:-1,average:-3});
check('stats seul', getStats([2]), {min:2,max:2,average:2});
check('stats vide', getStats([]), null);
