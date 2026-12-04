import { omit } from '#core/features/objects/utils/omit';

describe('#01 => omit by key', () => {
  test('#01 => removes the listed keys', () =>
    expect(omit('key', { a: 1, b: 2, c: 3 }, 'a', 'c')).toEqual({ b: 2 }));

  test('#02 => keeps every key without keys', () =>
    expect(omit('key', { a: 1, b: 2 })).toEqual({ a: 1, b: 2 }));

  test('#03 => ignores an absent key', () =>
    expect(omit('key', { a: 1 }, 'z' as never)).toEqual({ a: 1 }));

  test('#04 => returns an empty object for an empty source', () =>
    expect(omit('key', {}, 'a')).toEqual({}));

  test('#05 => keeps falsy values', () =>
    expect(omit('key', { a: 0, b: '', c: false }, 'z')).toEqual({
      a: 0,
      b: '',
      c: false,
    }));

  test('#06 => copies nested objects by reference', () => {
    const nested = { x: 1 };
    expect(omit('key', { a: nested }, 'z').a).toBe(nested);
  });

  test('#07 => returns a new object', () => {
    const object = { a: 1 };
    expect(omit('key', object)).not.toBe(object);
  });
});

describe('#02 => omit by element', () => {
  test('#01 => removes the listed values', () =>
    expect(omit('element', { a: 1, b: 2, c: 1 }, 1)).toEqual({ b: 2 }));

  test('#02 => keeps every value without values', () =>
    expect(omit('element', { a: 1, b: 2 })).toEqual({ a: 1, b: 2 }));

  test('#03 => ignores an absent value', () =>
    expect(omit('element', { a: 1 }, 9)).toEqual({ a: 1 }));

  test('#04 => keeps falsy values when not listed', () =>
    expect(omit('element', { a: 0, b: '', c: null }, 9)).toEqual({
      a: 0,
      b: '',
      c: null,
    }));

  test('#05 => removes a null value when listed', () =>
    expect(omit('element', { a: 1, b: null }, null)).toEqual({ a: 1 }));

  test('#06 => removes duplicated values', () =>
    expect(omit('element', { a: 'x', b: 'x' }, 'x')).toEqual({}));
});
