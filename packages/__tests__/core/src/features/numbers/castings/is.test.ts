import * as _castings from '@bemedev/core/lib/globals/castings';

const fn = _castings.numbers.is;

describe('#01 => is', () => {
  test('#01 => detects an integer', () => expect(fn(42)).toBe(true));
  test('#02 => detects a decimal', () => expect(fn(3.5)).toBe(true));
  test('#03 => detects NaN', () => expect(fn(NaN)).toBe(true));
  test('#04 => rejects a numeric string', () => expect(fn('42')).toBe(false));
  test('#05 => rejects null', () => expect(fn(null)).toBe(false));
  test('#06 => rejects undefined', () => expect(fn(undefined)).toBe(false));
  test('#07 => rejects a bigint', () => expect(fn(1n)).toBe(false));
});
