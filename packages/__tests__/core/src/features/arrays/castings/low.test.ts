import * as _castings from '@bemedev/core/lib/globals/castings';

const low = _castings.arrays.low;

describe('#01 => low', () => {
  test('#01 => collects the values', () => expect(low(1, 2, 3)).toEqual([1, 2, 3]));

  test('#02 => returns an empty array with no values', () =>
    expect(low()).toEqual([]));

  test('#03 => keeps arrays as elements', () =>
    expect(low([1], [2])).toEqual([[1], [2]]));

  test('#04 => keeps a single value', () => expect(low('a')).toEqual(['a']));

  test('#05 => returns a new array', () => {
    const values: number[] = [1, 2];
    expect(low(...values)).not.toBe(values);
  });
});
