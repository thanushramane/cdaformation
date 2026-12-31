export function filterByCategory(transactions, category) {
  return transactions.filter(item => item.category === category);
}
