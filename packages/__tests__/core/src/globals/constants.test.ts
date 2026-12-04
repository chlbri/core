import { PRIMITIVES } from '#core/globals/constants';

describe('#01 => PRIMITIVES', () => {
  test('#00 => is an array', () => expect(Array.isArray(PRIMITIVES)).toBe(true));
  test('#01 => has seven entries', () => expect(PRIMITIVES).toHaveLength(7));
  test('#02 => starts with string', () => expect(PRIMITIVES[0]).toBe('string'));
  test('#03 => then number', () => expect(PRIMITIVES[1]).toBe('number'));
  test('#04 => then boolean', () => expect(PRIMITIVES[2]).toBe('boolean'));
  test('#05 => then bigint', () => expect(PRIMITIVES[3]).toBe('bigint'));
  test('#06 => then symbol', () => expect(PRIMITIVES[4]).toBe('symbol'));
  test('#07 => then undefined', () => expect(PRIMITIVES[5]).toBe('undefined'));
  test('#08 => ends with null', () => expect(PRIMITIVES[6]).toBe('null'));

  test('#09 => matches the full tuple', () =>
    expect(PRIMITIVES).toEqual([
      'string',
      'number',
      'boolean',
      'bigint',
      'symbol',
      'undefined',
      'null',
    ]));

  test('#10 => contains only strings', () =>
    expect(PRIMITIVES.every(item => typeof item === 'string')).toBe(true));

  test('#11 => contains null', () => expect(PRIMITIVES).toContain('null'));

  test('#12 => has no duplicates', () =>
    expect(new Set(PRIMITIVES).size).toBe(PRIMITIVES.length));
});
