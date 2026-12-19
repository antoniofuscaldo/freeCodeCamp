import { describe, expect, it } from 'vitest';

import { createBoard } from '../2026-12-18.js';

describe('createBoard', () => {
  it('createBoard([3, 3]) should return [["X", "O", "X"], ["O", "X", "O"], ["X", "O", "X"]]', () => {
    expect(createBoard([3, 3])).toEqual([
      ['X', 'O', 'X'],
      ['O', 'X', 'O'],
      ['X', 'O', 'X'],
    ]);
  });

  it('createBoard([6, 1]) should return [["X"], ["O"], ["X"], ["O"], ["X"], ["O"]]', () => {
    expect(createBoard([6, 1])).toEqual([
      ['X'],
      ['O'],
      ['X'],
      ['O'],
      ['X'],
      ['O'],
    ]);
  });

  it('createBoard([2, 10]) should return [["X", "O", "X", "O", "X", "O", "X", "O", "X", "O"], ["O", "X", "O", "X", "O", "X", "O", "X", "O", "X"]]', () => {
    expect(createBoard([2, 10])).toEqual([
      ['X', 'O', 'X', 'O', 'X', 'O', 'X', 'O', 'X', 'O'],
      ['O', 'X', 'O', 'X', 'O', 'X', 'O', 'X', 'O', 'X'],
    ]);
  });

  it('createBoard([5, 4]) should return [["X", "O", "X", "O"], ["O", "X", "O", "X"], ["X", "O", "X", "O"], ["O", "X", "O", "X"], ["X", "O", "X", "O"]]', () => {
    expect(createBoard([5, 4])).toEqual([
      ['X', 'O', 'X', 'O'],
      ['O', 'X', 'O', 'X'],
      ['X', 'O', 'X', 'O'],
      ['O', 'X', 'O', 'X'],
      ['X', 'O', 'X', 'O'],
    ]);
  });
});
