import * as _castings from '@bemedev/core/lib/globals/castings';

const fn = _castings.common.symbol;

describe('#01 => symbol all', () => {
  const value = Symbol('a');

  test('#01 => is a function', () => expect(typeof fn).toBe('function'));
  test('#02 => keeps the reference', () => expect(fn(value)).toBe(value));
  test('#03 => is accepts a symbol', () => expect(fn.is(value)).toBe(true));
  test('#04 => is rejects a string', () => expect(fn.is('a')).toBe(false));
  test('#05 => forceCast keeps a value', () => expect(fn.forceCast('a')).toBe('a'));

  test('#06 => dynamic keeps the reference', () =>
    expect(fn.dynamic(value)).toBe(value));
});
