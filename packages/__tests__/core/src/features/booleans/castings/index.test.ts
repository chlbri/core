import * as _castings from '@bemedev/core/lib/globals/castings';

const is = _castings.booleans.is;

describe('#01 => is', () => {
  test('#01 => true is boolean', () => expect(is(true)).toBe(true));
  test('#02 => false is boolean', () => expect(is(false)).toBe(true));
  test('#03 => 0 is not boolean', () => expect(is(0)).toBe(false));
  test('#04 => 1 is not boolean', () => expect(is(1)).toBe(false));
  test('#05 => "" is not boolean', () => expect(is('')).toBe(false));
  test('#06 => "true" is not boolean', () => expect(is('true')).toBe(false));
  test('#07 => null is not boolean', () => expect(is(null)).toBe(false));
  test('#08 => undefined is not boolean', () => expect(is(undefined)).toBe(false));
  test('#09 => NaN is not boolean', () => expect(is(NaN)).toBe(false));
  test('#10 => array is not boolean', () => expect(is([])).toBe(false));
  test('#11 => object is not boolean', () => expect(is({})).toBe(false));
  test('#12 => bigint is not boolean', () => expect(is(1n)).toBe(false));
});
