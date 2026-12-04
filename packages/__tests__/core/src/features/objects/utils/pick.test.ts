import { pick } from '#core/features/objects/utils/pick';

describe('#01 => pick by key', () => {
  test('#01 => keeps the listed keys', () =>
    expect(pick('key', { a: 1, b: 2, c: 3 }, 'a', 'c')).toEqual({ a: 1, c: 3 }));

  test('#02 => keeps nothing without keys', () =>
    expect(pick('key', { a: 1, b: 2 })).toEqual({}));

  test('#03 => ignores an absent key', () =>
    expect(pick('key', { a: 1 }, 'z' as never)).toEqual({}));

  test('#04 => returns an empty object for an empty source', () =>
    expect(pick('key', {}, 'a')).toEqual({}));

  test('#05 => keeps falsy values', () =>
    expect(pick('key', { a: 0, b: '', c: false }, 'a', 'b', 'c')).toEqual({
      a: 0,
      b: '',
      c: false,
    }));

  test('#06 => returns a new object', () => {
    const object = { a: 1 };
    expect(pick('key', object, 'a')).not.toBe(object);
  });
});

describe('#02 => pick by element', () => {
  test('#01 => keeps the listed values', () =>
    expect(pick('element', { a: 1, b: 2, c: 1 }, 1)).toEqual({ a: 1, c: 1 }));

  test('#02 => keeps nothing without values', () =>
    expect(pick('element', { a: 1, b: 2 })).toEqual({}));

  test('#03 => ignores an absent value', () =>
    expect(pick('element', { a: 1 }, 9)).toEqual({}));

  test('#04 => keeps falsy values when listed', () =>
    expect(pick('element', { a: 0, b: '', c: null }, 0, '', null)).toEqual({
      a: 0,
      b: '',
      c: null,
    }));

  test('#05 => keeps duplicated values', () =>
    expect(pick('element', { a: 'x', b: 'x' }, 'x')).toEqual({ a: 'x', b: 'x' }));
});
