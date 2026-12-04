import { omitIs } from '#core/features/objects/utils/omit.is';

describe('#01 => omitIs by key', () => {
  test('#01 => returns true without keys', () =>
    expect(omitIs('key', { a: 1 })).toBe(true));

  test('#02 => returns true when keys are absent', () =>
    expect(omitIs('key', { a: 1 }, 'z')).toBe(true));

  test('#03 => returns false when a key is present', () =>
    expect(omitIs('key', { a: 1 }, 'a')).toBe(false));

  test('#04 => returns false on the first present key', () =>
    expect(omitIs('key', { a: 1, b: 2 }, 'z', 'b')).toBe(false));

  test('#05 => inspects only the own entries', () =>
    expect(omitIs('key', { a: 1 }, 'toString')).toBe(true));
});

describe('#02 => omitIs by element', () => {
  test('#01 => returns true without values', () =>
    expect(omitIs('element', { a: 1 })).toBe(true));

  test('#02 => returns true when values are absent', () =>
    expect(omitIs('element', { a: 1 }, 9)).toBe(true));

  test('#03 => returns false when a value is present', () =>
    expect(omitIs('element', { a: 1 }, 1)).toBe(false));

  test('#04 => matches null values', () =>
    expect(omitIs('element', { a: null }, null)).toBe(false));

  test('#05 => ignores nested content', () =>
    expect(omitIs('element', { a: { b: 1 } }, 1)).toBe(true));
});
