import { describe, expect, it } from 'vitest';

import { toScreamingSnakeCase } from '../2026-12-28.js';

describe('toScreamingSnakeCase', () => {
  it('toScreamingSnakeCase("userEmail") should return "USER_EMAIL"', () => {
    expect(toScreamingSnakeCase('userEmail')).toEqual('USER_EMAIL');
  });

  it('toScreamingSnakeCase("UserPassword") should return "USER_PASSWORD"', () => {
    expect(toScreamingSnakeCase('UserPassword')).toEqual('USER_PASSWORD');
  });

  it('toScreamingSnakeCase("user_id") should return "USER_ID"', () => {
    expect(toScreamingSnakeCase('user_id')).toEqual('USER_ID');
  });

  it('toScreamingSnakeCase("user-address") should return "USER_ADDRESS"', () => {
    expect(toScreamingSnakeCase('user-address')).toEqual('USER_ADDRESS');
  });

  it('toScreamingSnakeCase("username") should return "USERNAME"', () => {
    expect(toScreamingSnakeCase('username')).toEqual('USERNAME');
  });

  it('toScreamingSnakeCase("my_variable_name") should return "MY_VARIABLE_NAME"', () => {
    expect(toScreamingSnakeCase('my_variable_name')).toEqual(
      'MY_VARIABLE_NAME',
    );
  });
});
