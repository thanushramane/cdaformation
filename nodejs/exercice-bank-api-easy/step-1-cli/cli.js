import { transactions } from '../data/transactions.js';
import { getBalance } from '../functions/balance.js';
import { filterByCategory } from '../functions/search.js';
// La catégorie est process.argv[2] ou args[0].
const args = process.argv.slice(2);
const category = args[0];
if (!category) {
  console.error('Usage : node cli.js <catégorie>');
  process.exitCode = 1;
} else {
  const results = filterByCategory(transactions, category);
  if (results.length === 0) {
    console.error('Aucune opération pour : ' + category);
    process.exitCode = 1;
  } else {
    for (const item of results) console.log(item.label + ' : ' + item.amount + ' €');
    console.log('Total : ' + getBalance(results) + ' €');
  }
}
