import * as _castings from '@bemedev/core/lib/globals/castings';

const omit = _castings.objects.omit;

describe('#01 => omit', () => {
  test('#01 => removes the listed keys', () =>
    expect(omit({ a: 1, b: 2, c: 3 }, 'a', 'c')).toEqual({ b: 2 }));

  test('#02 => keeps the unlisted keys', () =>
    expect(omit({ a: 1, b: 2 }, 'a')).toEqual({ b: 2 }));

  test('#03 => returns a copy without keys', () =>
    expect(omit({ a: 1, b: 2 })).toEqual({ a: 1, b: 2 }));

  test('#04 => ignores an absent key', () =>
    expect(omit({ a: 1 }, 'z' as never)).toEqual({ a: 1 }));

  test('#05 => does not mutate the source', () => {
    const object = { a: 1, b: 2 };
    omit(object, 'a');
    expect(object).toEqual({ a: 1, b: 2 });
  });

  test('#06 => returns a new object', () => {
    const object = { a: 1 };
    expect(omit(object)).not.toBe(object);
  });

  test('#07 => does not traverse nested objects', () =>
    expect(omit({ nested: { a: 1, b: 2 } }, 'a')).toEqual({
      nested: { a: 1, b: 2 },
    }));

  test('#08 => returns an empty object for an empty source', () =>
    expect(omit({}, 'a')).toEqual({}));
});
