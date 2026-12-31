/**

Takeoff Fuel

Given the numbers of gallons of fuel currently in your airplane, and the required number of liters of fuel to reach your destination, determine how many additional gallons of fuel you should add.

1 gallon equals 3.78541 liters.
If the airplane already has enough fuel, return 0.
You can only add whole gallons.
Do not include decimals in the return number.

Tests:
Waiting:1. fuelToAdd(0, 1) should return 1.
Waiting:2. fuelToAdd(5, 40) should return 6.
Waiting:3. fuelToAdd(10, 30) should return 0.
Waiting:4. fuelToAdd(896, 20500) should return 4520.
Waiting:5. fuelToAdd(1000, 50000) should return 12209.

*/

export function fuelToAdd(currentGallons, requiredLiters) {
  const neededLiters = requiredLiters - currentGallons * 3.78541;
  if (neededLiters <= 0) return 0;
  return Math.ceil(neededLiters / 3.78541 - 1e-9);
}
