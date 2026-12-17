import { describe, expect, it } from 'vitest';

import { updateInventory } from '../2026-12-12.js';

describe('updateInventory', () => {
  it('updateInventory([[2, "apples"], [5, "bananas"]], [[1, "apples"], [3, "bananas"]]) should return [[3, "apples"], [8, "bananas"]]', () => {
    expect(
      updateInventory(
        [
          [2, 'apples'],
          [5, 'bananas'],
        ],
        [
          [1, 'apples'],
          [3, 'bananas'],
        ],
      ),
    ).toEqual([
      [3, 'apples'],
      [8, 'bananas'],
    ]);
  });

  it('updateInventory([[2, "apples"], [5, "bananas"]], [[1, "apples"], [3, "bananas"], [4, "oranges"]]) should return [[3, "apples"], [8, "bananas"], [4, "oranges"]]', () => {
    expect(
      updateInventory(
        [
          [2, 'apples'],
          [5, 'bananas'],
        ],
        [
          [1, 'apples'],
          [3, 'bananas'],
          [4, 'oranges'],
        ],
      ),
    ).toEqual([
      [3, 'apples'],
      [8, 'bananas'],
      [4, 'oranges'],
    ]);
  });

  it('updateInventory([], [[10, "apples"], [30, "bananas"], [20, "oranges"]]) should return [[10, "apples"], [30, "bananas"], [20, "oranges"]]', () => {
    expect(
      updateInventory(
        [],
        [
          [10, 'apples'],
          [30, 'bananas'],
          [20, 'oranges'],
        ],
      ),
    ).toEqual([
      [10, 'apples'],
      [30, 'bananas'],
      [20, 'oranges'],
    ]);
  });

  it('updateInventory([[0, "Bowling Ball"], [0, "Dirty Socks"], [0, "Hair Pin"], [0, "Microphone"]], [[1, "Hair Pin"], [1, "Half-Eaten Apple"], [1, "Bowling Ball"], [1, "Toothpaste"]]) should return [[1, "Bowling Ball"], [0, "Dirty Socks"], [1, "Hair Pin"], [0, "Microphone"], [1, "Half-Eaten Apple"], [1, "Toothpaste"]]', () => {
    expect(
      updateInventory(
        [
          [0, 'Bowling Ball'],
          [0, 'Dirty Socks'],
          [0, 'Hair Pin'],
          [0, 'Microphone'],
        ],
        [
          [1, 'Hair Pin'],
          [1, 'Half-Eaten Apple'],
          [1, 'Bowling Ball'],
          [1, 'Toothpaste'],
        ],
      ),
    ).toEqual([
      [1, 'Bowling Ball'],
      [0, 'Dirty Socks'],
      [1, 'Hair Pin'],
      [0, 'Microphone'],
      [1, 'Half-Eaten Apple'],
      [1, 'Toothpaste'],
    ]);
  });
});
