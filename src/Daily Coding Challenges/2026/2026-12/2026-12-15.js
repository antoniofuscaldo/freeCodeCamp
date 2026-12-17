/**

Speed Check

Given the speed you are traveling in miles per hour (MPH), and a speed limit in kilometers per hour (KPH), determine whether you are speeding and if you will get a warning or a ticket.

1 mile equals 1.60934 kilometers.
If you are traveling less than or equal to the speed limit, return "Not Speeding".
If you are traveling 5 KPH or less over the speed limit, return "Warning".
If you are traveling more than 5 KPH over the speed limit, return "Ticket".

Tests:
Waiting:1. speedCheck(30, 70) should return "Not Speeding".
Waiting:2. speedCheck(40, 60) should return "Warning".
Waiting:3. speedCheck(40, 65) should return "Not Speeding".
Waiting:4. speedCheck(60, 90) should return "Ticket".
Waiting:5. speedCheck(65, 100) should return "Warning".
Waiting:6. speedCheck(88, 40) should return "Ticket".

*/

export function speedCheck(speedMph, speedLimitKph) {
  const speedKph = speedMph * 1.60934;
  if (speedKph <= speedLimitKph) return 'Not Speeding';
  if (speedKph <= speedLimitKph + 5) return 'Warning';
  return 'Ticket';
}
