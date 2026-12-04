import * as _castings from '@bemedev/core/lib/globals/castings';

const pick = _castings.objects.pick;

describe('#01 => pick', () => {
  test('#01 => keeps the listed keys', () =>
    expect(pick({ a: 1, b: 2, c: 3 }, 'a', 'c')).toEqual({ a: 1, c: 3 }));

  test('#02 => keeps nothing without keys', () =>
    expect(pick({ a: 1, b: 2 })).toEqual({}));

  test('#03 => ignores an absent key', () =>
    expect(pick({ a: 1 }, 'z' as never)).toEqual({}));

  test('#04 => keeps falsy values', () =>
    expect(pick({ a: 0, b: '', c: false }, 'a', 'b', 'c')).toEqual({
      a: 0,
      b: '',
      c: false,
    }));

  test('#05 => does not traverse nested objects', () =>
    expect(pick({ nested: { a: 1 } }, 'a')).toEqual({}));

  test('#06 => does not mutate the source', () => {
    const object = { a: 1, b: 2 };
    pick(object, 'a');
    expect(object).toEqual({ a: 1, b: 2 });
  });

  test('#07 => returns a new object', () => {
    const object = { a: 1 };
    expect(pick(object, 'a')).not.toBe(object);
  });

  test('#08 => returns an empty object for an empty source', () =>
    expect(pick({}, 'a')).toEqual({}));
});
