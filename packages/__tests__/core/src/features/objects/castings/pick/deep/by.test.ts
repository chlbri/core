import * as _castings from '@bemedev/core/lib/globals/castings';

const by = _castings.objects.pick.deep.by;

describe('#01 => pick deep by', () => {
  test('#01 => keeps the value at the root', () =>
    expect(by({ a: 1, b: 2 }, 1)).toEqual({ a: 1 }));

  test('#02 => keeps the value at every depth', () =>
    expect(by({ a: 1, n: { b: 1, c: 2 } }, 1)).toEqual({ a: 1, n: { b: 1 } }));

  test('#03 => keeps a deeply nested match', () =>
    expect(by({ n: { m: { a: 1, b: 2 } } }, 1)).toEqual({ n: { m: { a: 1 } } }));

  test('#04 => drops a nested branch without match', () =>
    expect(by({ n: { b: 2 } }, 1)).toEqual({}));

  test('#05 => keeps falsy values when listed', () =>
    expect(by({ a: 0, b: 1 }, 0)).toEqual({ a: 0 }));

  test('#06 => keeps arrays by reference', () => {
    const array = [1];
    expect(by({ a: array }, array).a).toBe(array);
  });

  test('#07 => does not mutate the source', () => {
    const object = { a: 1, n: { a: 1 } };
    by(object, 1);
    expect(object).toEqual({ a: 1, n: { a: 1 } });
  });
});
