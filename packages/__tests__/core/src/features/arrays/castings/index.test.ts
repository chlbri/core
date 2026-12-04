import * as _castings from '@bemedev/core/lib/globals/castings';

const collect = _castings.arrays;

describe('#01 => collect', () => {
  test('#01 => collects the given values', () =>
    expect(collect(1, 2, 3)).toEqual([1, 2, 3]));

  test('#02 => returns an empty array with no values', () =>
    expect(collect()).toEqual([]));

  test('#03 => collects a single value', () => expect(collect('a')).toEqual(['a']));

  test('#04 => keeps nested arrays as elements', () =>
    expect(collect([1], [2])).toEqual([[1], [2]]));

  test('#05 => preserves the order of the values', () =>
    expect(collect(3, 1, 2)).toEqual([3, 1, 2]));

  test('#06 => returns a new array', () => {
    const values = [1, 2];
    expect(collect(...values)).not.toBe(values);
  });
});
