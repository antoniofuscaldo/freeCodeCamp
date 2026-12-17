import { describe, expect, it } from 'vitest';

import { hasConsonantCount } from '../2026-12-16.js';

describe('hasConsonantCount', () => {
  it('hasConsonantCount("helloworld", 7) should return true', () => {
    expect(hasConsonantCount('helloworld', 7)).toEqual(true);
  });

  it('hasConsonantCount("eieio", 5) should return false', () => {
    expect(hasConsonantCount('eieio', 5)).toEqual(false);
  });

  it('hasConsonantCount("freeCodeCamp Rocks!", 11) should return true', () => {
    expect(hasConsonantCount('freeCodeCamp Rocks!', 11)).toEqual(true);
  });

  it('hasConsonantCount("Th3 Qu!ck Br0wn F0x Jump5 0ver Th3 L@zy D0g.", 24) should return false', () => {
    expect(
      hasConsonantCount('Th3 Qu!ck Br0wn F0x Jump5 0ver Th3 L@zy D0g.', 24),
    ).toEqual(false);
  });

  it('hasConsonantCount("Th3 Qu!ck Br0wn F0x Jump5 0ver Th3 L@zy D0g.", 23) should return true', () => {
    expect(
      hasConsonantCount('Th3 Qu!ck Br0wn F0x Jump5 0ver Th3 L@zy D0g.', 23),
    ).toEqual(true);
  });
});
