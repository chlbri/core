import * as _castings from '@bemedev/core/lib/globals/castings';

const dynamic = _castings.arrays.dynamic;

describe('#01 => dynamic', () => {
  const array = [1, 2, 3];

  test('#00 => starts from an array', () => expect(Array.isArray(array)).toBe(true));

  test('#01 => returns the same reference', () =>
    expect(dynamic(array)).toBe(array));

  test('#02 => keeps the values', () => expect(dynamic(array)).toEqual([1, 2, 3]));
  test('#03 => accepts an empty array', () => expect(dynamic([])).toEqual([]));

  test('#04 => accepts a readonly tuple', () =>
    expect(dynamic([1, 'a'] as const)).toEqual([1, 'a']));

  test('#05 => accepts a nested array', () =>
    expect(dynamic([[1], [2]])).toEqual([[1], [2]]));
});
