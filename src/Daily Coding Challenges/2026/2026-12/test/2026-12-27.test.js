import { describe, expect, it } from 'vitest';

import { rockPaperScissors } from '../2026-12-27.js';

describe('rockPaperScissors', () => {
  it('rockPaperScissors("Rock", "Rock") should return "Tie"', () => {
    expect(rockPaperScissors('Rock', 'Rock')).toEqual('Tie');
  });

  it('rockPaperScissors("Rock", "Paper") should return "Player 2 wins"', () => {
    expect(rockPaperScissors('Rock', 'Paper')).toEqual('Player 2 wins');
  });

  it('rockPaperScissors("Scissors", "Paper") should return "Player 1 wins"', () => {
    expect(rockPaperScissors('Scissors', 'Paper')).toEqual('Player 1 wins');
  });

  it('rockPaperScissors("Rock", "Scissors") should return "Player 1 wins"', () => {
    expect(rockPaperScissors('Rock', 'Scissors')).toEqual('Player 1 wins');
  });

  it('rockPaperScissors("Scissors", "Scissors") should return "Tie"', () => {
    expect(rockPaperScissors('Scissors', 'Scissors')).toEqual('Tie');
  });

  it('rockPaperScissors("Scissors", "Rock") should return "Player 2 wins"', () => {
    expect(rockPaperScissors('Scissors', 'Rock')).toEqual('Player 2 wins');
  });
});
