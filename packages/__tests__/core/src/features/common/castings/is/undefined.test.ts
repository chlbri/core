import * as _castings from '@bemedev/core/lib/globals/castings';

const fn = _castings.common.is.undefined;

describe('#01 => is undefined', () => {
  test('#01 => accepts undefined', () => expect(fn(undefined)).toBe(true));
  test('#02 => rejects null', () => expect(fn(null)).toBe(false));
  test('#03 => rejects zero', () => expect(fn(0)).toBe(false));
  test('#04 => rejects an empty string', () => expect(fn('')).toBe(false));
  test('#05 => rejects an object', () => expect(fn({})).toBe(false));
});
