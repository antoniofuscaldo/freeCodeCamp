import { describe, expect, it } from 'vitest';

import { stringSum } from '../2026-12-30.js';

describe('stringSum', () => {
  it('stringSum("3apples2bananas") should return 5', () => {
    expect(stringSum('3apples2bananas')).toEqual(5);
  });

  it('stringSum("10cats5dogs2birds") should return 17', () => {
    expect(stringSum('10cats5dogs2birds')).toEqual(17);
  });

  it('stringSum("125344") should return 125344', () => {
    expect(stringSum('125344')).toEqual(125344);
  });

  it('stringSum("a1b20c300") should return 321', () => {
    expect(stringSum('a1b20c300')).toEqual(321);
  });

  it('stringSum("a12b34c56d78e90f123g456h789i0j1k2l3m4n5") should return 1653', () => {
    expect(stringSum('a12b34c56d78e90f123g456h789i0j1k2l3m4n5')).toEqual(1653);
  });
});
