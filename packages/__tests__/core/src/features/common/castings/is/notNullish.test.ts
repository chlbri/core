import * as _castings from '@bemedev/core/lib/globals/castings';

const fn = _castings.common.is.notNullish;

describe('#01 => is not nullish', () => {
  test('#01 => rejects null', () => expect(fn(null)).toBe(false));
  test('#02 => rejects undefined', () => expect(fn(undefined)).toBe(false));
  test('#03 => accepts a number', () => expect(fn(1)).toBe(true));
  test('#04 => accepts zero', () => expect(fn(0)).toBe(true));
  test('#05 => accepts an empty string', () => expect(fn('')).toBe(true));
  test('#06 => accepts false', () => expect(fn(false)).toBe(true));
});
