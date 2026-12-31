// 1 : [3, 1, 2, 4], car b et a pointent sur le même tableau. Mutation.
const a = [3, 1, 2];
const b = a;
b.push(4);
console.log(a);

// 2 : [3, 1, 2], [1, 2, 3]. toSorted crée une copie.
const c = [3, 1, 2];
const d = c.toSorted();
console.log(c, d);

// 3 : [1, 2, 3], [1, 2, 3], true. sort modifie le tableau original.
const e = [3, 1, 2];
const f = e.sort();
console.log(e, f, e === f);

// 4 : 4. push renvoie la nouvelle longueur et modifie g.
const g = [1, 2, 3];
const h = g.push(4);
console.log(h);

// 5 : [10, 100, 9], tri lexicographique par défaut. Pas de mutation.
const i = [10, 9, 100];
console.log(i.toSorted());

// 6 : [undefined, undefined, undefined]. Il manque return dans les accolades.
console.log([1, 2, 3].map((n) => { n * 2 }));

// Vérification Node : les six résultats correspondent aux prédictions.
