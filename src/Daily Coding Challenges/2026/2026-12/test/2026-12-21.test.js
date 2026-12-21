import { describe, expect, it } from 'vitest';

import { daylightHours } from '../2026-12-21.js';

describe('daylightHours', () => {
  it('daylightHours(45) should return 9', () => {
    expect(daylightHours(45)).toEqual(9);
  });

  it('daylightHours(0) should return 12', () => {
    expect(daylightHours(0)).toEqual(12);
  });

  it('daylightHours(-90) should return 24', () => {
    expect(daylightHours(-90)).toEqual(24);
  });

  it('daylightHours(-10) should return 12', () => {
    expect(daylightHours(-10)).toEqual(12);
  });

  it('daylightHours(23) should return 10', () => {
    expect(daylightHours(23)).toEqual(10);
  });

  it('daylightHours(88) should return 0', () => {
    expect(daylightHours(88)).toEqual(0);
  });

  it('daylightHours(-33) should return 13', () => {
    expect(daylightHours(-33)).toEqual(13);
  });

  it('daylightHours(70) should return 2', () => {
    expect(daylightHours(70)).toEqual(2);
  });
});
