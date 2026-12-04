import * as _castings from '@bemedev/core/lib/globals/castings';

const omit = _castings.objects.omit.const;

describe('#01 => omit const', () => {
  test('#01 => removes the listed keys', () =>
    expect(omit({ a: 1, b: 2 }, 'a')).toEqual({ b: 2 }));

  test('#02 => keeps the unlisted keys', () =>
    expect(omit({ a: 1, b: 2, c: 3 }, 'b')).toEqual({ a: 1, c: 3 }));

  test('#03 => returns a copy without keys', () =>
    expect(omit({ a: 1 })).toEqual({ a: 1 }));

  test('#04 => does not mutate the source', () => {
    const object = { a: 1, b: 2 };
    omit(object, 'a');
    expect(object).toEqual({ a: 1, b: 2 });
  });

  test('#05 => returns a new object', () => {
    const object = { a: 1 };
    expect(omit(object)).not.toBe(object);
  });

  test('#06 => keeps nested objects untouched', () =>
    expect(omit({ a: 2, nested: { a: 1 } }, 'a')).toEqual({ nested: { a: 1 } }));
});
