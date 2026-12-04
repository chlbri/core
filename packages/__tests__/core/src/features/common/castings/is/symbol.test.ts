import fn from '#core/features/common/castings/is/symbol';

describe('#01 => is symbol', () => {
  test('#01 => accepts a symbol', () => expect(fn(Symbol('a'))).toBe(true));

  test('#02 => accepts a well-known symbol', () =>
    expect(fn(Symbol.iterator)).toBe(true));

  test('#03 => rejects a string', () => expect(fn('a')).toBe(false));
  test('#04 => rejects a number', () => expect(fn(0)).toBe(false));
  test('#05 => rejects an object', () => expect(fn({})).toBe(false));
});
