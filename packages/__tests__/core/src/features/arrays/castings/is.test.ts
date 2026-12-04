import * as _castings from '@bemedev/core/lib/globals/castings';

const is = _castings.arrays.is;

describe('#01 => is', () => {
  test('#01 => detects an empty array', () => expect(is([])).toBe(true));
  test('#02 => detects a non-empty array', () => expect(is([1, 2])).toBe(true));
  test('#03 => detects a nested array', () => expect(is([[1]])).toBe(true));

  test('#04 => detects a readonly tuple at runtime', () =>
    expect(is([1, 2] as const)).toBe(true));

  test('#05 => rejects a string', () => expect(is('abc')).toBe(false));
  test('#06 => rejects an object', () => expect(is({})).toBe(false));
  test('#07 => rejects null', () => expect(is(null)).toBe(false));
  test('#08 => rejects undefined', () => expect(is(undefined)).toBe(false));
  test('#09 => rejects a number', () => expect(is(42)).toBe(false));
  test('#10 => rejects a function', () => expect(is(() => 1)).toBe(false));
});
