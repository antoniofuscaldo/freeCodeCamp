/**

Permutation Count

Given a string, return the number of distinct permutations that can be formed from its characters.

A permutation is any reordering of the characters in the string.
Do not count duplicate permutations.
If the string contains repeated characters, repeated arrangements should only be counted once.
The string will contain only letters (A-Z, a-z).
For example, given "abb", return 3 because there's three unique ways to arrange the letters: "abb", "bab", and "bba".

Tests:
Waiting:1. countPermutations("abb") should return 3.
Waiting:2. countPermutations("abc") should return 6.
Waiting:3. countPermutations("racecar") should return 630.
Waiting:4. countPermutations("freecodecamp") should return 39916800.

*/

export function countPermutations(str) {
  const factorial = (n) => (n <= 1 ? 1 : n * factorial(n - 1));
  const counts = {};

  for (const char of str) {
    counts[char] = (counts[char] || 0) + 1;
  }

  let denominator = 1;
  for (const count of Object.values(counts)) {
    denominator *= factorial(count);
  }

  return factorial(str.length) / denominator;
}
