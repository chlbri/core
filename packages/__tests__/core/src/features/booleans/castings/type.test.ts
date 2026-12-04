import * as _castings from '@bemedev/core/lib/globals/castings';

const booleanType = _castings.booleans.type;

describe('#01 => type', () => {
  test('#01 => is Boolean', () => expect(booleanType).toBe(Boolean));
  test('#02 => 0 is false', () => expect(booleanType(0)).toBe(false));
  test('#03 => 1 is true', () => expect(booleanType(1)).toBe(true));
  test('#04 => "" is false', () => expect(booleanType('')).toBe(false));
  test('#05 => "a" is true', () => expect(booleanType('a')).toBe(true));
  test('#06 => null is false', () => expect(booleanType(null)).toBe(false));

  test('#07 => undefined is false', () =>
    expect(booleanType(undefined)).toBe(false));

  test('#08 => NaN is false', () => expect(booleanType(NaN)).toBe(false));
  test('#09 => [] is true', () => expect(booleanType([])).toBe(true));
  test('#10 => {} is true', () => expect(booleanType({})).toBe(true));
  test('#11 => 0n is false', () => expect(booleanType(0n)).toBe(false));
  test('#12 => 1n is true', () => expect(booleanType(1n)).toBe(true));
});
