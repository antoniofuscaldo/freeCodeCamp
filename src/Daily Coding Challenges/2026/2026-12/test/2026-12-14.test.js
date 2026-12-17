import { describe, expect, it } from 'vitest';

import { titleCase } from '../2026-12-14.js';

describe('titleCase', () => {
  it('titleCase("hello world") should return "Hello World"', () => {
    expect(titleCase('hello world')).toEqual('Hello World');
  });

  it('titleCase("the quick brown fox") should return "The Quick Brown Fox"', () => {
    expect(titleCase('the quick brown fox')).toEqual('The Quick Brown Fox');
  });

  it('titleCase("JAVASCRIPT AND PYTHON") should return "Javascript And Python"', () => {
    expect(titleCase('JAVASCRIPT AND PYTHON')).toEqual('Javascript And Python');
  });

  it('titleCase("AvOcAdO tOAst fOr brEAkfAst") should return "Avocado Toast For Breakfast"', () => {
    expect(titleCase('AvOcAdO tOAst fOr brEAkfAst')).toEqual(
      'Avocado Toast For Breakfast',
    );
  });
});
