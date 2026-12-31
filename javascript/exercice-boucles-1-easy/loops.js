function countAbove(numbers, threshold) {
  let count = 0;
  for (const number of numbers) if (number > threshold) count++;
  return count;
}
function pickEverySecond(items) {
  const result = [];
  for (let i = 0; i < items.length; i += 2) result.push(items[i]);
  return result;
}
function getLastItems(items, count) {
  const result = [];
  for (let i = items.length - 1; i >= 0 && result.length < count; i--) result.push(items[i]);
  return result;
}
function isSorted(numbers) {
  for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] < numbers[i - 1]) return false;
  }
  return true;
}
function countDown(start) {
  const result = [];
  while (start > 0) {
    result.push(start);
    start--;
  }
  return result;
}
function swapEnds(items) {
  const result = [];
  for (const item of items) result.push(item);
  if (result.length > 1) {
    const first = result[0];
    result[0] = result[result.length - 1];
    result[result.length - 1] = first;
  }
  return result;
}
function getQuantity(stock, product) {
  return stock[product] || 0;
}
function countByCategory(products) {
  const result = {};
  for (const product of products) {
    result[product.category] = (result[product.category] || 0) + 1;
  }
  return result;
}
console.log(countAbove([1, 5, 7], 4), countAbove([], 4));
console.log(pickEverySecond(['a', 'b', 'c']), pickEverySecond([]));
console.log(getLastItems([1, 2, 3, 4], 2), getLastItems([1], 3));
console.log(isSorted([1, 2, 2]), isSorted([3, 1]));
console.log(countDown(3), countDown(0));
console.log(swapEnds([1, 2, 3]), swapEnds([]));
console.log(getQuantity({ pommes: 5 }, 'pommes'), getQuantity({}, 'pommes'));
console.log(countByCategory([{category:'audio'}, {category:'audio'}]), countByCategory([]));
