/**

Daylight Hours

December 21st is the winter solstice for the northern hemisphere and the summer solstice for the southern hemisphere. That means it's the day with the least daylight in the north and the most daylight in the south.

Given a latitude number from -90 to 90, return a rough approximation of daylight hours on the solstice using the following table:

Latitude	Daylight Hours
-90	24
-75	23
-60	21
-45	15
-30	13
-15	12
0	12
15	11
30	10
45	9
60	6
75	2
90	0
If the given latitude does not exactly match a table entry, use the value of the closest latitude.

Tests:
Waiting:1. daylightHours(45) should return 9.
Waiting:2. daylightHours(0) should return 12.
Waiting:3. daylightHours(-90) should return 24.
Waiting:4. daylightHours(-10) should return 12.
Waiting:5. daylightHours(23) should return 10.
Waiting:6. daylightHours(88) should return 0.
Waiting:7. daylightHours(-33) should return 13.
Waiting:8. daylightHours(70) should return 2.

*/

export function daylightHours(latitude) {
  const table = [
    [-90, 24],
    [-75, 23],
    [-60, 21],
    [-45, 15],
    [-30, 13],
    [-15, 12],
    [0, 12],
    [15, 11],
    [30, 10],
    [45, 9],
    [60, 6],
    [75, 2],
    [90, 0],
  ];
  return table.reduce((best, entry) =>
    Math.abs(entry[0] - latitude) < Math.abs(best[0] - latitude) ? entry : best,
  )[1];
}
