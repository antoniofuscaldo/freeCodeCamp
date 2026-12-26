import { describe, expect, it } from 'vitest';

import { sumDivisors } from '../2026-12-26.js';

describe('sumDivisors', () => {
  it('sumDivisors(6) should return 12', () => {
    expect(sumDivisors(6)).toEqual(12);
  });

  it('sumDivisors(13) should return 14', () => {
    expect(sumDivisors(13)).toEqual(14);
  });

  it('sumDivisors(28) should return 56', () => {
    expect(sumDivisors(28)).toEqual(56);
  });

  it('sumDivisors(84) should return 224', () => {
    expect(sumDivisors(84)).toEqual(224);
  });

  it('sumDivisors(549) should return 806', () => {
    expect(sumDivisors(549)).toEqual(806);
  });

  it('sumDivisors(9348) should return 23520', () => {
    expect(sumDivisors(9348)).toEqual(23520);
  });
});
