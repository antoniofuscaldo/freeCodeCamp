import { describe, expect, it } from 'vitest';

import { getNextLocation } from '../2026-11-29.js';

describe('getNextLocation', () => {
  it('getNextLocation([[0,0,0,0], [0,0,0,0], [0,1,2,0], [0,0,0,0]]) should return [2, 3]', () => {
    expect(
      getNextLocation([
        [0, 0, 0, 0],
        [0, 0, 0, 0],
        [0, 1, 2, 0],
        [0, 0, 0, 0],
      ]),
    ).toEqual([2, 3]);
  });

  it('getNextLocation([[0,0,0,0], [0,0,1,0], [0,2,0,0], [0,0,0,0]]) should return [3, 0]', () => {
    expect(
      getNextLocation([
        [0, 0, 0, 0],
        [0, 0, 1, 0],
        [0, 2, 0, 0],
        [0, 0, 0, 0],
      ]),
    ).toEqual([3, 0]);
  });

  it('getNextLocation([[0,2,0,0], [1,0,0,0], [0,0,0,0], [0,0,0,0]]) should return [1, 2]', () => {
    expect(
      getNextLocation([
        [0, 2, 0, 0],
        [1, 0, 0, 0],
        [0, 0, 0, 0],
        [0, 0, 0, 0],
      ]),
    ).toEqual([1, 2]);
  });

  it('getNextLocation([[0,0,0,0], [0,0,0,0], [2,0,0,0], [0,1,0,0]]) should return [1, 1]', () => {
    expect(
      getNextLocation([
        [0, 0, 0, 0],
        [0, 0, 0, 0],
        [2, 0, 0, 0],
        [0, 1, 0, 0],
      ]),
    ).toEqual([1, 1]);
  });

  it('getNextLocation([[0,0,0,0], [0,0,0,0], [0,0,1,0], [0,0,0,2]]) should return [2, 2]', () => {
    expect(
      getNextLocation([
        [0, 0, 0, 0],
        [0, 0, 0, 0],
        [0, 0, 1, 0],
        [0, 0, 0, 2],
      ]),
    ).toEqual([2, 2]);
  });
});
