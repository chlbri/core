import { omitDeepIs } from '#core/features/objects/utils/omit.deep.is';

describe('#01 => omitDeepIs by key', () => {
  test('#01 => returns true without keys', () =>
    expect(omitDeepIs('key', { a: 1 })).toBe(true));

  test('#02 => returns true when the key is absent at every depth', () =>
    expect(omitDeepIs('key', { nested: { a: 1 } }, 'z')).toBe(true));

  test('#03 => returns false when the key is at the root', () =>
    expect(omitDeepIs('key', { a: 1 }, 'a')).toBe(false));

  test('#04 => returns false when the key is nested', () =>
    expect(omitDeepIs('key', { nested: { a: 1 } }, 'a')).toBe(false));

  test('#05 => returns false when the key is deeply nested', () =>
    expect(omitDeepIs('key', { a: { b: { c: 1 } } }, 'c')).toBe(false));

  test('#06 => ignores keys inside arrays', () =>
    expect(omitDeepIs('key', { a: [{ b: 1 }] }, 'b')).toBe(true));
});

describe('#02 => omitDeepIs by element', () => {
  test('#01 => returns true when the value is absent at every depth', () =>
    expect(omitDeepIs('element', { nested: { a: 1 } }, 9)).toBe(true));

  test('#02 => returns false when the value is at the root', () =>
    expect(omitDeepIs('element', { a: 1 }, 1)).toBe(false));

  test('#03 => returns false when the value is nested', () =>
    expect(omitDeepIs('element', { nested: { a: 1 } }, 1)).toBe(false));

  test('#04 => matches null values', () =>
    expect(omitDeepIs('element', { nested: { a: null } }, null as never)).toBe(
      false,
    ));

  test('#05 => matches false values', () =>
    expect(omitDeepIs('element', { a: false }, false)).toBe(false));

  test('#06 => compares array references', () => {
    const array = [1];
    expect(omitDeepIs('element', { a: array }, array as never)).toBe(false);
  });
});
