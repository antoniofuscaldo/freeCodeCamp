/**

Purge Most Frequent

Given an array of values, remove all occurrences of the most frequently occurring element and return the resulting array.

If multiple values are tied for most frequent, remove all of them.
Do not change any of the other elements or their order.

Tests:
Waiting:1. purgeMostFrequent([1, 2, 2, 3]) should return [1, 3].
Waiting:2. purgeMostFrequent(["a", "b", "d", "b", "c", "d", "c", "d", "c", "d"]) should return ["a", "b", "b", "c", "c", "c"].
Waiting:3. purgeMostFrequent(["red", "blue", "green", "red", "blue", "green", "blue"]) should return ["red", "green", "red", "green"].
Waiting:4. purgeMostFrequent([5, 5, 5, 5]) should return [].
Waiting:5. purgeMostFrequent([10, 12, 7, 3, 7, 7, 12, 12]) should return [10, 3].

*/

export function purgeMostFrequent(arr) {
  const counts = new Map();
  let max = 0;

  for (const value of arr) {
    const count = (counts.get(value) || 0) + 1;
    counts.set(value, count);
    if (count > max) max = count;
  }

  return arr.filter((value) => counts.get(value) < max);
}
