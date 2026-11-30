import { describe, expect, it } from 'vitest';

import { detectAI } from '../2026-11-30.js';

describe('detectAI', () => {
  it('detectAI("The quick brown fox jumped over the lazy dog.") should return "Human"', () => {
    expect(detectAI('The quick brown fox jumped over the lazy dog.')).toEqual(
      'Human',
    );
  });

  it('detectAI("The hypersonic brown fox - jumped (over) the lazy dog.") should return "Human"', () => {
    expect(
      detectAI('The hypersonic brown fox - jumped (over) the lazy dog.'),
    ).toEqual('Human');
  });

  it('detectAI("Yes - you\'re right! I made a mistake there - let me try again.") should return "AI"', () => {
    expect(
      detectAI(
        "Yes - you're right! I made a mistake there - let me try again.",
      ),
    ).toEqual('AI');
  });

  it('detectAI("The extraordinary students were studying vivaciously.") should return "AI"', () => {
    expect(
      detectAI('The extraordinary students were studying vivaciously.'),
    ).toEqual('AI');
  });

  it('detectAI("The (excited) student was (coding) in the library.") should return "AI"', () => {
    expect(
      detectAI('The (excited) student was (coding) in the library.'),
    ).toEqual('AI');
  });
});
