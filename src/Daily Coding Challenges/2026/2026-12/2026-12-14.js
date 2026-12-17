/**

Capitalize It

Given a string title, return a new string formatted in title case using the following rules:

Capitalize the first letter of each word.
Make all other letters in each word lowercase.
Words are always separated by a single space.

Tests:
Waiting:1. titleCase("hello world") should return "Hello World".
Waiting:2. titleCase("the quick brown fox") should return "The Quick Brown Fox".
Waiting:3. titleCase("JAVASCRIPT AND PYTHON") should return "Javascript And Python".
Waiting:4. titleCase("AvOcAdO tOAst fOr brEAkfAst") should return "Avocado Toast For Breakfast".

*/

export function titleCase(title) {
  return title
    .split(' ')
    .map((word) => word[0].toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
}
