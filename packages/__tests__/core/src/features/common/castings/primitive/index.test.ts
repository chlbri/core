import * as _castings from '@bemedev/core/lib/globals/castings';

const fn = _castings.common.primitive;

describe('#01 => primitive cast', () => {
  test('#01 => is a function', () => expect(typeof fn).toBe('function'));
  test('#02 => keeps a string', () => expect(fn('a')).toBe('a'));
  test('#03 => keeps a number', () => expect(fn(0)).toBe(0));
  test('#04 => keeps a boolean', () => expect(fn(false)).toBe(false));
  test('#05 => keeps null', () => expect(fn(null)).toBe(null));
  test('#06 => keeps undefined', () => expect(fn(undefined)).toBeUndefined());

  test('#07 => forceCast keeps an object', () => {
    const value = { a: 1 };
    expect(fn.forceCast(value)).toBe(value);
  });

  test('#08 => dynamic keeps a string', () => expect(fn.dynamic('a')).toBe('a'));
});
