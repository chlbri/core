import * as _castings from '@bemedev/core/lib/globals/castings';

const fn = _castings.common.is.defined;

describe('#01 => is defined', () => {
  test('#01 => accepts a number', () => expect(fn(1)).toBe(true));
  test('#02 => accepts zero', () => expect(fn(0)).toBe(true));
  test('#03 => accepts an empty string', () => expect(fn('')).toBe(true));
  test('#04 => accepts false', () => expect(fn(false)).toBe(true));
  test('#05 => accepts NaN', () => expect(fn(NaN)).toBe(true));
  test('#06 => accepts an object', () => expect(fn({})).toBe(true));
  test('#07 => rejects null', () => expect(fn(null)).toBe(false));
  test('#08 => rejects undefined', () => expect(fn(undefined)).toBe(false));
});
