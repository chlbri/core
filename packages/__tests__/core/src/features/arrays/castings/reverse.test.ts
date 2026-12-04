import * as _castings from '@bemedev/core/lib/globals/castings';

const reverse = _castings.arrays.reverse;

describe('#01 => reverse', () => {
  test('#01 => reverses three values', () =>
    expect(reverse(1, 2, 3)).toEqual([3, 2, 1]));

  test('#02 => returns an empty array for no values', () =>
    expect(reverse()).toEqual([]));

  test('#03 => keeps a single value', () => expect(reverse(1)).toEqual([1]));

  test('#04 => reverses strings', () =>
    expect(reverse('a', 'b')).toEqual(['b', 'a']));

  test('#05 => keeps nested arrays as elements', () =>
    expect(reverse([1], [2])).toEqual([[2], [1]]));

  test('#06 => returns a new array', () => {
    const values: number[] = [1, 2];
    expect(reverse(...values)).not.toBe(values);
  });
});
