/**

SCREAMING_SNAKE_CASE

Given a string representing a variable name, return the variable name converted to SCREAMING_SNAKE_CASE.

The given variable names will be written in one of the following formats:

camelCase
PascalCase
snake_case
kebab-case
In the above formats, words are separated by an underscore (_), a hyphen (-), or a new word starts with a capital letter.

To convert to SCREAMING_SNAKE_CASE:

Make all letters uppercase
Separate words with an underscore (_)

Tests:
Waiting:1. toScreamingSnakeCase("userEmail") should return "USER_EMAIL".
Waiting:2. toScreamingSnakeCase("UserPassword") should return "USER_PASSWORD".
Waiting:3. toScreamingSnakeCase("user_id") should return "USER_ID".
Waiting:4. toScreamingSnakeCase("user-address") should return "USER_ADDRESS".
Waiting:5. toScreamingSnakeCase("username") should return "USERNAME".
Waiting:6. toScreamingSnakeCase("my_variable_name") should return "MY_VARIABLE_NAME".

*/

export function toScreamingSnakeCase(variableName) {
  return variableName
    .replace(/([a-z0-9])([A-Z])/g, '$1_$2')
    .replace(/[-_]+/g, '_')
    .toUpperCase();
}
