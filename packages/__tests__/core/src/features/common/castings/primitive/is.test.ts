import * as _castings from '@bemedev/core/lib/globals/castings';

const fn = _castings.common.primitive.is;

describe('#01 => is primitive', () => {
  test('#01 => accepts a string', () => expect(fn('a')).toBe(true));
  test('#02 => accepts a number', () => expect(fn(0)).toBe(true));
  test('#03 => accepts a boolean', () => expect(fn(false)).toBe(true));
  test('#04 => accepts a bigint', () => expect(fn(1n)).toBe(true));
  test('#05 => accepts a symbol', () => expect(fn(Symbol('a'))).toBe(true));
  test('#06 => accepts null', () => expect(fn(null)).toBe(true));
  test('#07 => accepts undefined', () => expect(fn(undefined)).toBe(true));
  test('#08 => rejects an object', () => expect(fn({})).toBe(false));
  test('#09 => rejects an array', () => expect(fn([])).toBe(false));
  test('#10 => rejects a function', () => expect(fn(() => 1)).toBe(false));
  test('#11 => rejects a Date', () => expect(fn(new Date())).toBe(false));
});
