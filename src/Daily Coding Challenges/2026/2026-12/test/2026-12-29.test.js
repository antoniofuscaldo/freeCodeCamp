import { describe, expect, it } from 'vitest';

import { fuelToAdd } from '../2026-12-29.js';

describe('fuelToAdd', () => {
  it('fuelToAdd(0, 1) should return 1', () => {
    expect(fuelToAdd(0, 1)).toEqual(1);
  });

  it('fuelToAdd(5, 40) should return 6', () => {
    expect(fuelToAdd(5, 40)).toEqual(6);
  });

  it('fuelToAdd(10, 30) should return 0', () => {
    expect(fuelToAdd(10, 30)).toEqual(0);
  });

  it('fuelToAdd(896, 20500) should return 4520', () => {
    expect(fuelToAdd(896, 20500)).toEqual(4520);
  });

  it('fuelToAdd(1000, 50000) should return 12209', () => {
    expect(fuelToAdd(1000, 50000)).toEqual(12209);
  });
});
