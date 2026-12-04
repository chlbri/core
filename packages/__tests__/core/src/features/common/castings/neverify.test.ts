import * as _castings from '@bemedev/core/lib/globals/castings';

const fn = _castings.common.neverify;

describe('#01 => neverify cast', () => {
  test('#01 => is a function', () => expect(typeof fn).toBe('function'));
  test('#02 => keeps a number', () => expect(fn(1)).toBe(1));
  test('#03 => keeps a string', () => expect(fn('a')).toBe('a'));
  test('#04 => keeps null', () => expect(fn(null)).toBe(null));

  test('#05 => keeps the same object reference', () => {
    const value = { a: 1 };
    expect(fn(value)).toBe(value);
  });
});
