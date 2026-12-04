import * as _castings from '@bemedev/core/lib/globals/castings';

const pick = _castings.objects.pick.deep;

describe('#01 => pick deep', () => {
  test('#01 => keeps the key at the root', () =>
    expect(pick({ a: 1, b: 2 }, 'a')).toEqual({ a: 1 }));

  test('#02 => keeps the key at every depth', () =>
    expect(pick({ a: 1, n: { a: 2, b: 3 } }, 'a')).toEqual({ a: 1, n: { a: 2 } }));

  test('#03 => keeps a deeply nested match', () =>
    expect(pick({ n: { m: { a: 1, b: 2 } } }, 'a')).toEqual({ n: { m: { a: 1 } } }));

  test('#04 => drops a nested branch without match', () =>
    expect(pick({ n: { b: 1 } }, 'a')).toEqual({}));

  test('#05 => keeps nothing without keys', () =>
    expect(pick({ a: 1 })).toEqual({}));

  test('#06 => keeps arrays as element values', () =>
    expect(pick({ a: [1, 2] }, 'a')).toEqual({ a: [1, 2] }));

  test('#07 => does not mutate the source', () => {
    const object = { a: 1, n: { a: 2 } };
    pick(object, 'a');
    expect(object).toEqual({ a: 1, n: { a: 2 } });
  });

  test('#08 => returns a new object', () => {
    const object = { a: 1 };
    expect(pick(object, 'a')).not.toBe(object);
  });
});
