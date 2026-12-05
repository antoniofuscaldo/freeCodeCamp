import { describe, expect, it } from 'vitest';

import { toSnake } from '../2026-12-02.js';

describe('toSnake', () => {
  it('toSnake("helloWorld") should return "hello_world"', () => {
    expect(toSnake('helloWorld')).toEqual('hello_world');
  });

  it('toSnake("myVariableName") should return "my_variable_name"', () => {
    expect(toSnake('myVariableName')).toEqual('my_variable_name');
  });

  it('toSnake("freecodecampDailyChallenges") should return "freecodecamp_daily_challenges"', () => {
    expect(toSnake('freecodecampDailyChallenges')).toEqual(
      'freecodecamp_daily_challenges',
    );
  });
});
