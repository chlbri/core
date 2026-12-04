import * as _castings from '@bemedev/core/lib/globals/castings';

const fn = _castings.common.required;

describe('#01 => required cast', () => {
  test('#01 => is a function', () => expect(typeof fn).toBe('function'));
  test('#02 => keeps a string', () => expect(fn('a')).toBe('a'));
  test('#03 => keeps a number', () => expect(fn(1)).toBe(1));
  test('#04 => keeps undefined', () => expect(fn(undefined)).toBeUndefined());

  test('#05 => keeps the same object reference', () => {
    const value = { a: 1 };
    expect(fn(value)).toBe(value);
  });
});
