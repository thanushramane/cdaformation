const products = [
  { id: 1, name: 'Clavier', category: 'informatique', price: 49, stock: 12 },
  { id: 2, name: 'Souris', category: 'informatique', price: 25, stock: 0 },
  { id: 3, name: 'Écran 27 pouces', category: 'informatique', price: 229, stock: 4 },
  { id: 4, name: 'Chaise', category: 'mobilier', price: 120, stock: 3 },
  { id: 5, name: 'Lampe', category: 'mobilier', price: 35, stock: 0 },
  { id: 6, name: 'Casque', category: 'audio', price: 79, stock: 8 },
];
const getNames = products => products.map(product => product.name);
const getInStock = products => products.filter(product => product.stock > 0);
const findById = (products, id) => products.find(product => product.id === id);
const getProductLabel = (products, id) => {
  const product = findById(products, id);
  if (!product) return 'Produit introuvable';
  return `${product.name} - ${product.price} €`;
};
const hasOutOfStock = products => products.some(product => product.stock === 0);
const areAllPriced = products => products.every(product => product.price > 0);
const getStockValue = products => products.reduce((sum, product) => sum + product.price * product.stock, 0);
const getCategories = products => products.map(product => product.category).filter((category, i, all) => all.indexOf(category) === i);
const sortByPrice = products => products.toSorted((a, b) => a.price - b.price);

console.log(getNames(products));
console.log(getInStock(products));
console.log(findById(products, 4), findById(products, 99));
console.log(getProductLabel(products, 4), getProductLabel(products, 99));
console.log(hasOutOfStock(products));
console.log(areAllPriced(products));
console.log(getStockValue(products));
console.log(getCategories(products));
console.log(sortByPrice(products));
console.log(products);
