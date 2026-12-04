import * as _castings from '@bemedev/core/lib/globals/castings';

const fn = _castings.common.symbol.is;

describe('#01 => symbol is guard', () => {
  test('#01 => is a function', () => expect(typeof fn).toBe('function'));
  test('#02 => accepts a symbol', () => expect(fn(Symbol('a'))).toBe(true));

  test('#03 => accepts a well-known symbol', () =>
    expect(fn(Symbol.iterator)).toBe(true));

  test('#04 => rejects a string', () => expect(fn('a')).toBe(false));
  test('#05 => rejects a number', () => expect(fn(0)).toBe(false));
  test('#06 => rejects null', () => expect(fn(null)).toBe(false));
  test('#07 => rejects an object', () => expect(fn({})).toBe(false));
});
