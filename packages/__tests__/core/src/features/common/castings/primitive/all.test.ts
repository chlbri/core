import * as _castings from '@bemedev/core/lib/globals/castings';

const fn = _castings.common.primitive;

describe('#01 => primitive all', () => {
  test('#01 => is a function', () => expect(typeof fn).toBe('function'));
  test('#02 => keeps a string', () => expect(fn('a')).toBe('a'));
  test('#03 => keeps null', () => expect(fn(null)).toBe(null));
  test('#04 => is accepts a number', () => expect(fn.is(1)).toBe(true));
  test('#05 => is rejects an object', () => expect(fn.is({})).toBe(false));

  test('#06 => object keeps an object', () =>
    expect(fn.object({ a: 1 })).toEqual({ a: 1 }));

  test('#07 => object.is accepts an array', () =>
    expect(fn.object.is([1])).toBe(true));
});
