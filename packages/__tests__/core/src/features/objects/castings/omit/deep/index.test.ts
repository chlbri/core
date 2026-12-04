import * as _castings from '@bemedev/core/lib/globals/castings';

const omit = _castings.objects.omit.deep;

describe('#01 => omit deep', () => {
  test('#01 => removes the key at the root', () =>
    expect(omit({ a: 1, b: 2 }, 'a')).toEqual({ b: 2 }));

  test('#02 => removes the key at every depth', () =>
    expect(omit({ a: 1, n: { a: 2, b: 3 } }, 'a')).toEqual({ n: { b: 3 } }));

  test('#03 => removes a deeply nested key', () =>
    expect(omit({ n: { m: { a: 1, b: 2 } } }, 'a')).toEqual({ n: { m: { b: 2 } } }));

  test('#04 => keeps empty nested objects', () =>
    expect(omit({ n: { a: 1 } }, 'a')).toEqual({ n: {} }));

  test('#05 => returns a copy without keys', () =>
    expect(omit({ a: 1, n: { b: 2 } })).toEqual({ a: 1, n: { b: 2 } }));

  test('#06 => does not mutate the source', () => {
    const object = { a: 1, n: { a: 2 } };
    omit(object, 'a');
    expect(object).toEqual({ a: 1, n: { a: 2 } });
  });

  test('#07 => returns a new object', () => {
    const object = { a: 1 };
    expect(omit(object)).not.toBe(object);
  });
});
