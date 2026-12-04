import * as _castings from '@bemedev/core/lib/globals/castings';

const is = _castings.strings.is;

describe('#01 => is', () => {
  test('#01 => accepts a string', () => expect(is('abc')).toBe(true));
  test('#02 => accepts an empty string', () => expect(is('')).toBe(true));
  test('#03 => rejects a number', () => expect(is(42)).toBe(false));
  test('#04 => rejects null', () => expect(is(null)).toBe(false));
  test('#05 => rejects undefined', () => expect(is(undefined)).toBe(false));
  test('#06 => rejects an object', () => expect(is({})).toBe(false));
});
