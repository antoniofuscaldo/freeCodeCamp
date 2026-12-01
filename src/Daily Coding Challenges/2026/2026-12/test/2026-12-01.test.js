import { describe, expect, it } from 'vitest';

import { convertToKm } from '../2026-12-01.js';

describe('convertToKm', () => {
  it('convertToKm(1) should return 1.61', () => {
    expect(convertToKm(1)).toEqual(1.61);
  });

  it('convertToKm(21) should return 33.8', () => {
    expect(convertToKm(21)).toEqual(33.8);
  });

  it('convertToKm(3.5) should return 5.63', () => {
    expect(convertToKm(3.5)).toEqual(5.63);
  });

  it('convertToKm(0) should return 0', () => {
    expect(convertToKm(0)).toEqual(0);
  });

  it('convertToKm(0.621371) should return 1', () => {
    expect(convertToKm(0.621371)).toEqual(1);
  });
});
