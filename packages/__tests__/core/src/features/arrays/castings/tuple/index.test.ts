import * as _castings from '@bemedev/core/lib/globals/castings';

const tuple = _castings.arrays.tuple;

describe('#01 => tuple', () => {
  test('#01 => keeps the values', () => expect(tuple(1, 2, 3)).toEqual([1, 2, 3]));
  test('#02 => returns an empty array', () => expect(tuple()).toEqual([]));
  test('#03 => keeps a single value', () => expect(tuple('a')).toEqual(['a']));

  test('#04 => keeps nested arrays', () =>
    expect(tuple([1], [2])).toEqual([[1], [2]]));

  test('#05 => returns an array', () => expect(Array.isArray(tuple(1))).toBe(true));
});
