import * as _castings from '@bemedev/core/lib/globals/castings';

const exclude = _castings.arrays.exclude;

describe('#01 => exclude', () => {
  const array = [1, 2, 3, 4];

  test('#00 => starts with four elements', () => expect(array).toHaveLength(4));

  test('#01 => removes a single value', () =>
    expect(exclude(array, 2)).toEqual([1, 3, 4]));

  test('#02 => removes several values', () =>
    expect(exclude(array, 1, 4)).toEqual([2, 3]));

  test('#03 => keeps every value without excludes', () =>
    expect(exclude(array)).toEqual([1, 2, 3, 4]));

  test('#04 => returns a new array', () =>
    expect(exclude(array, 2)).not.toBe(array));

  test('#05 => does not mutate the input', () =>
    expect(array).toEqual([1, 2, 3, 4]));

  test('#06 => removes every duplicate occurrence', () =>
    expect(exclude([1, 1, 2], 1)).toEqual([2]));

  test('#07 => works with strings', () =>
    expect(exclude(['a', 'b', 'a'], 'a')).toEqual(['b']));

  test('#08 => returns an empty array for an empty input', () =>
    expect(exclude([])).toEqual([]));
});
