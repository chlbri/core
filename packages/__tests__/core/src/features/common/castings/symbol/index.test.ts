import fn from '#core/features/common/castings/symbol/index';

describe('#01 => symbol cast', () => {
  const value = Symbol('a');

  test('#01 => is a function', () => expect(typeof fn).toBe('function'));
  test('#02 => keeps the reference', () => expect(fn(value)).toBe(value));
  test('#03 => forceCast keeps a value', () => expect(fn.forceCast('a')).toBe('a'));

  test('#04 => dynamic keeps the reference', () =>
    expect(fn.dynamic(value)).toBe(value));

  test('#05 => keeps a well-known symbol', () =>
    expect(fn(Symbol.iterator)).toBe(Symbol.iterator));
});
