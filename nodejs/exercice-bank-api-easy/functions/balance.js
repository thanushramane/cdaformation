export function getBalance(transactions) {
  return transactions.reduce((sum, item) => sum + item.amount, 0);
}
