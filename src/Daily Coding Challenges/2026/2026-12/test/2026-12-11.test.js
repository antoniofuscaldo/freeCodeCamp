import { describe, expect, it } from 'vitest';

import { toRoman } from '../2026-12-11.js';

describe('toRoman', () => {
  it('toRoman(18) should return "XVIII"', () => {
    expect(toRoman(18)).toEqual('XVIII');
  });

  it('toRoman(19) should return "XIX"', () => {
    expect(toRoman(19)).toEqual('XIX');
  });

  it('toRoman(1464) should return "MCDLXIV"', () => {
    expect(toRoman(1464)).toEqual('MCDLXIV');
  });

  it('toRoman(2025) should return "MMXXV"', () => {
    expect(toRoman(2025)).toEqual('MMXXV');
  });

  it('toRoman(3999) should return "MMMCMXCIX"', () => {
    expect(toRoman(3999)).toEqual('MMMCMXCIX');
  });
});
