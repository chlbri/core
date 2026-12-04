import * as _castings from '@bemedev/core/lib/globals/castings';

const noExtra = _castings.objects.noExtra;

describe('#01 => noExtra', () => {
  const object = { a: 1, b: 2 };

  test('#01 => returns an identity function', () =>
    expect(noExtra({ a: 1, b: 2 })(object)).toBe(object));

  test('#02 => returns the same reference without a schema', () =>
    expect(noExtra()(object)).toBe(object));

  test('#03 => keeps the values', () =>
    expect(noExtra({ a: 1 })({ a: 1 })).toEqual({ a: 1 }));

  test('#04 => keeps a partial schema value', () =>
    expect(noExtra<{ a?: number }>()({})).toEqual({}));

  test('#05 => returns a function', () =>
    expect(typeof noExtra({ a: 1 })).toBe('function'));
});
