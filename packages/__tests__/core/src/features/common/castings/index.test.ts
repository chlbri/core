import * as _castings from '@bemedev/core/lib/globals/castings';

const fn = _castings.common;

describe('#01 => base cast', () => {
  test('#01 => is a function', () => expect(typeof fn).toBe('function'));
  test('#02 => keeps a string', () => expect(fn('a')).toBe('a'));
  test('#03 => keeps a number', () => expect(fn(0)).toBe(0));

  test('#04 => returns undefined without a value', () =>
    expect(fn(undefined)).toBeUndefined());

  test('#05 => keeps the same object reference', () => {
    const value = { a: 1 };
    expect(fn(value)).toBe(value);
  });

  test('#06 => forceCast keeps a value', () => expect(fn.forceCast('a')).toBe('a'));
  test('#07 => dynamic keeps a value', () => expect(fn.dynamic(1)).toBe(1));
});
