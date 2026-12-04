import * as _castings from '@bemedev/core/lib/globals/castings';

const indexes = _castings.arrays.indexes;

describe('#01 => indexes', () => {
  test('#01 => returns the index of a single value', () =>
    expect(indexes('a')).toEqual([0]));

  test('#02 => returns the indexes of three values', () =>
    expect(indexes('a', 'b', 'c')).toEqual([0, 1, 2]));

  test('#03 => returns an empty array for no values', () =>
    expect(indexes()).toEqual([]));

  test('#04 => ignores the values', () =>
    expect(indexes(10, 20)).toEqual(indexes('x', 'y')));

  test('#05 => returns five indexes', () =>
    expect(indexes(1, 2, 3, 4, 5)).toEqual([0, 1, 2, 3, 4]));
});
