import * as _castings from '@bemedev/core/lib/globals/castings';

const fn = _castings.common.is.notNull;

describe('#01 => is not null', () => {
  test('#01 => rejects null', () => expect(fn(null)).toBe(false));
  test('#02 => accepts undefined', () => expect(fn(undefined)).toBe(true));
  test('#03 => accepts a number', () => expect(fn(1)).toBe(true));
  test('#04 => accepts an empty string', () => expect(fn('')).toBe(true));
  test('#05 => accepts an object', () => expect(fn({})).toBe(true));
});
