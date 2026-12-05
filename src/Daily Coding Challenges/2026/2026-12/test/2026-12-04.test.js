import { describe, expect, it } from 'vitest';

import { countPermutations } from '../2026-12-04.js';

describe('countPermutations', () => {
  it('countPermutations("abb") should return 3', () => {
    expect(countPermutations('abb')).toEqual(3);
  });

  it('countPermutations("abc") should return 6', () => {
    expect(countPermutations('abc')).toEqual(6);
  });

  it('countPermutations("racecar") should return 630', () => {
    expect(countPermutations('racecar')).toEqual(630);
  });

  it('countPermutations("freecodecamp") should return 39916800', () => {
    expect(countPermutations('freecodecamp')).toEqual(39916800);
  });
});
