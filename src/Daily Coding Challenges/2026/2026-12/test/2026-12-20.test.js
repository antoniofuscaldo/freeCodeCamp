import { describe, expect, it } from 'vitest';

import { purgeMostFrequent } from '../2026-12-20.js';

describe('purgeMostFrequent', () => {
  it('purgeMostFrequent([1, 2, 2, 3]) should return [1, 3]', () => {
    expect(purgeMostFrequent([1, 2, 2, 3])).toEqual([1, 3]);
  });

  it('purgeMostFrequent(["a", "b", "d", "b", "c", "d", "c", "d", "c", "d"]) should return ["a", "b", "b", "c", "c", "c"]', () => {
    expect(
      purgeMostFrequent(['a', 'b', 'd', 'b', 'c', 'd', 'c', 'd', 'c', 'd']),
    ).toEqual(['a', 'b', 'b', 'c', 'c', 'c']);
  });

  it('purgeMostFrequent(["red", "blue", "green", "red", "blue", "green", "blue"]) should return ["red", "green", "red", "green"]', () => {
    expect(
      purgeMostFrequent([
        'red',
        'blue',
        'green',
        'red',
        'blue',
        'green',
        'blue',
      ]),
    ).toEqual(['red', 'green', 'red', 'green']);
  });

  it('purgeMostFrequent([5, 5, 5, 5]) should return []', () => {
    expect(purgeMostFrequent([5, 5, 5, 5])).toEqual([]);
  });

  it('purgeMostFrequent([10, 12, 7, 3, 7, 7, 12, 12]) should return [10, 3]', () => {
    expect(purgeMostFrequent([10, 12, 7, 3, 7, 7, 12, 12])).toEqual([10, 3]);
  });
});
