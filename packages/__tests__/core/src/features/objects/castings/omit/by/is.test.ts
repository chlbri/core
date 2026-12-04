import * as _castings from '@bemedev/core/lib/globals/castings';

const is = _castings.objects.omit.by.is;

describe('#01 => omit by is', () => {
  test('#01 => returns true without values', () => expect(is({ a: 1 })).toBe(true));

  test('#02 => returns true when the value is absent', () =>
    expect(is({ a: 1 }, 9)).toBe(true));

  test('#03 => returns false when the value is present', () =>
    expect(is({ a: 1 }, 1)).toBe(false));

  test('#04 => matches null values', () =>
    expect(is({ a: null }, null)).toBe(false));

  test('#05 => ignores nested values', () =>
    expect(is({ nested: { a: 1 } }, 1)).toBe(true));

  test('#06 => ignores an object value', () => {
    const nested = { a: 1 };
    expect(is({ nested }, { a: 1 })).toBe(true);
  });
});
