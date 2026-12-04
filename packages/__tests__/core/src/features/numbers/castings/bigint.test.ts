import * as _castings from '@bemedev/core/lib/globals/castings';

const fn = _castings.numbers.bigint;

describe('#01 => bigint cast', () => {
  test('#01 => returns the given bigint', () => expect(fn(1n)).toBe(1n));
  test('#02 => is detects a bigint', () => expect(fn.is(1n)).toBe(true));
  test('#03 => is rejects a number', () => expect(fn.is(1)).toBe(false));
  test('#04 => is rejects a numeric string', () => expect(fn.is('1')).toBe(false));
});
