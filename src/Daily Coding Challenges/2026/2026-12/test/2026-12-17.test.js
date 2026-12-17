import { describe, expect, it } from 'vitest';

import { parseBlockquote } from '../2026-12-17.js';

describe('parseBlockquote', () => {
  it('parseBlockquote("> This is a quote") should return "<blockquote>This is a quote</blockquote>"', () => {
    expect(parseBlockquote('> This is a quote')).toEqual(
      '<blockquote>This is a quote</blockquote>',
    );
  });

  it('parseBlockquote(" > This is also a quote") should return "<blockquote>This is also a quote</blockquote>"', () => {
    expect(parseBlockquote(' > This is also a quote')).toEqual(
      '<blockquote>This is also a quote</blockquote>',
    );
  });

  it('parseBlockquote("  >    So  Is  This") should return "<blockquote>So  Is  This</blockquote>"', () => {
    expect(parseBlockquote('  >    So  Is  This')).toEqual(
      '<blockquote>So  Is  This</blockquote>',
    );
  });
});
