import { describe, expect, it } from 'vitest';

import { speedCheck } from '../2026-12-15.js';

describe('speedCheck', () => {
  it('speedCheck(30, 70) should return "Not Speeding"', () => {
    expect(speedCheck(30, 70)).toEqual('Not Speeding');
  });

  it('speedCheck(40, 60) should return "Warning"', () => {
    expect(speedCheck(40, 60)).toEqual('Warning');
  });

  it('speedCheck(40, 65) should return "Not Speeding"', () => {
    expect(speedCheck(40, 65)).toEqual('Not Speeding');
  });

  it('speedCheck(60, 90) should return "Ticket"', () => {
    expect(speedCheck(60, 90)).toEqual('Ticket');
  });

  it('speedCheck(65, 100) should return "Warning"', () => {
    expect(speedCheck(65, 100)).toEqual('Warning');
  });

  it('speedCheck(88, 40) should return "Ticket"', () => {
    expect(speedCheck(88, 40)).toEqual('Ticket');
  });
});
