import * as _castings from '@bemedev/core/lib/globals/castings';

const has = _castings.arrays._length.has;

describe('#01 => has', () => {
  test('#01 => returns a function', () => expect(typeof has(1)).toBe('function'));
  test('#02 => matches an exact length', () => expect(has(2)([1, 2])).toBe(true));
  test('#03 => rejects a shorter array', () => expect(has(2)([1])).toBe(false));
  test('#04 => rejects a longer array', () => expect(has(2)([1, 2, 3])).toBe(false));

  test('#05 => matches an empty array for zero', () =>
    expect(has(0)([])).toBe(true));

  test('#06 => matches a sparse array length', () =>
    expect(has(2)(Array(2))).toBe(true));

  test('#07 => rejects a non-array', () => expect(has(2)('ab')).toBe(false));
  test('#08 => rejects null', () => expect(has(2)(null)).toBe(false));
  test('#09 => rejects undefined', () => expect(has(2)(undefined)).toBe(false));
});
