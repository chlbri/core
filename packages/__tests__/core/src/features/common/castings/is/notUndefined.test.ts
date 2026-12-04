import * as _castings from '@bemedev/core/lib/globals/castings';

const fn = _castings.common.is.notUndefined;

describe('#01 => is not undefined', () => {
  test('#01 => rejects undefined', () => expect(fn(undefined)).toBe(false));
  test('#02 => accepts null', () => expect(fn(null)).toBe(true));
  test('#03 => accepts a number', () => expect(fn(1)).toBe(true));
  test('#04 => accepts an empty string', () => expect(fn('')).toBe(true));
  test('#05 => accepts false', () => expect(fn(false)).toBe(true));
});
