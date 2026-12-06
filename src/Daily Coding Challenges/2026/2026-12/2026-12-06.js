/**

Date Formatter

Given a date in the format "Month day, year", return the date in the format "YYYY-MM-DD".

The given month will be the full English month name. For example: "January", "February", etc.
In the return value, pad the month and day with leading zeros if necessary to ensure two digits.
For example, given "December 6, 2025", return "2025-12-06".

Tests:
Waiting:1. formatDate("December 6, 2025") should return "2025-12-06".
Waiting:2. formatDate("January 1, 2000") should return "2000-01-01".
Waiting:3. formatDate("November 11, 1111") should return "1111-11-11".
Waiting:4. formatDate("September 7, 512") should return "512-09-07".
Waiting:5. formatDate("May 4, 1950") should return "1950-05-04".
Waiting:6. formatDate("February 29, 1992") should return "1992-02-29".

*/

export function formatDate(dateString) {
  const months = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ];
  const match = dateString.match(/^(\w+) (\d+), (\d+)$/);
  const month = String(months.indexOf(match[1]) + 1).padStart(2, '0');
  const day = match[2].padStart(2, '0');
  return `${match[3]}-${month}-${day}`;
}
