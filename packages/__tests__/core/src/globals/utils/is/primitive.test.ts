import { PRIMITIVES, isPrimitive } from '#utils/is/primitive';

describe('#01 => isPrimitive', () => {
  test('#00 => is a function', () => expect(typeof isPrimitive).toBe('function'));
  test('#01 => accepts a string', () => expect(isPrimitive('a')).toBe(true));
  test('#02 => accepts a number', () => expect(isPrimitive(1)).toBe(true));
  test('#03 => accepts a boolean', () => expect(isPrimitive(true)).toBe(true));
  test('#04 => accepts a bigint', () => expect(isPrimitive(1n)).toBe(true));
  test('#05 => accepts a symbol', () => expect(isPrimitive(Symbol('a'))).toBe(true));
  test('#06 => accepts undefined', () => expect(isPrimitive(undefined)).toBe(true));
  test('#07 => accepts null', () => expect(isPrimitive(null)).toBe(true));
  test('#08 => accepts NaN', () => expect(isPrimitive(NaN)).toBe(true));
  test('#09 => accepts negative zero', () => expect(isPrimitive(-0)).toBe(true));
  test('#10 => rejects an object', () => expect(isPrimitive({})).toBe(false));
  test('#11 => rejects an array', () => expect(isPrimitive([])).toBe(false));

  test('#12 => rejects a function', () => {
    expect(isPrimitive(() => 1)).toBe(false);
  });

  test('#13 => rejects a Date', () => {
    expect(isPrimitive(new Date())).toBe(false);
  });

  test('#14 => accepts a missing argument', () => {
    expect(isPrimitive()).toBe(true);
  });
});

describe('#02 => PRIMITIVES', () => {
  test('#00 => is an array', () => expect(Array.isArray(PRIMITIVES)).toBe(true));
  test('#01 => has seven entries', () => expect(PRIMITIVES).toHaveLength(7));
  test('#02 => contains string', () => expect(PRIMITIVES).toContain('string'));
  test('#03 => contains number', () => expect(PRIMITIVES).toContain('number'));
  test('#04 => contains boolean', () => expect(PRIMITIVES).toContain('boolean'));
  test('#05 => contains bigint', () => expect(PRIMITIVES).toContain('bigint'));
  test('#06 => contains symbol', () => expect(PRIMITIVES).toContain('symbol'));
  test('#07 => contains undefined', () => expect(PRIMITIVES).toContain('undefined'));
  test('#08 => contains null', () => expect(PRIMITIVES).toContain('null'));
});
