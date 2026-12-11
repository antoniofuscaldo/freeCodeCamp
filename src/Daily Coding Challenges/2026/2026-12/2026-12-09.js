/**

Most Frequent

Given an array of elements, return the element that appears most frequently.

There will always be a single most frequent element.

Tests:
Waiting:1. mostFrequent(["a", "b", "a", "c"]) should return "a".
Waiting:2. mostFrequent([2, 3, 5, 2, 6, 3, 2, 7, 2, 9]) should return 2.
Waiting:3. mostFrequent([true, false, "false", "true", false]) should return false.
Waiting:4. mostFrequent([40, 20, 70, 30, 10, 40, 10, 50, 40, 60]) should return 40.

*/

export function mostFrequent(arr) {
  const counts = new Map();
  let max = 0;
  let result;

  for (const item of arr) {
    const count = (counts.get(item) || 0) + 1;
    counts.set(item, count);

    if (count > max) {
      max = count;
      result = item;
    }
  }

  return result;
}
