import * as _castings from '@bemedev/core/lib/globals/castings';

const omit = _castings.objects.omit.deep.by;

describe('#01 => omit deep by', () => {
  test('#01 => removes the value at the root', () =>
    expect(omit({ a: 1, b: 2 }, 1)).toEqual({ b: 2 }));

  test('#02 => removes the value at every depth', () =>
    expect(omit({ a: 1, n: { b: 1, c: 2 } }, 1)).toEqual({ n: { c: 2 } }));

  test('#03 => removes a deeply nested value', () =>
    expect(omit({ n: { m: { a: 1, b: 2 } } }, 1)).toEqual({ n: { m: { b: 2 } } }));

  test('#04 => drops falsy values', () =>
    expect(omit({ a: 0, b: false, c: null }, 9)).toEqual({}));

  test('#05 => keeps empty nested objects', () =>
    expect(omit({ n: { a: 1 } }, 1)).toEqual({ n: {} }));

  test('#06 => returns a copy without values', () =>
    expect(omit({ a: 1 })).toEqual({ a: 1 }));

  test('#07 => does not mutate the source', () => {
    const object = { a: 1, n: { a: 1 } };
    omit(object, 1);
    expect(object).toEqual({ a: 1, n: { a: 1 } });
  });
});
