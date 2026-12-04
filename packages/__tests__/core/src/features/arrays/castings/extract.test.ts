import * as _castings from '@bemedev/core/lib/globals/castings';

const extract = _castings.arrays.extract;

describe('#01 => extract', () => {
  const array = [1, 2, 3, 4];

  test('#00 => starts with four elements', () => expect(array).toHaveLength(4));
  test('#01 => keeps a single value', () => expect(extract(array, 2)).toEqual([2]));

  test('#02 => keeps several values', () =>
    expect(extract(array, 1, 4)).toEqual([1, 4]));

  test('#03 => keeps nothing without extractors', () =>
    expect(extract(array)).toEqual([]));

  test('#04 => returns a new array', () =>
    expect(extract(array, 2)).not.toBe(array));

  test('#05 => does not mutate the input', () =>
    expect(array).toEqual([1, 2, 3, 4]));

  test('#06 => keeps every duplicate occurrence', () =>
    expect(extract([1, 1, 2], 1)).toEqual([1, 1]));

  test('#07 => works with strings', () =>
    expect(extract(['a', 'b', 'a'], 'a')).toEqual(['a', 'a']));

  test('#08 => returns an empty array for an empty input', () =>
    expect(extract([])).toEqual([]));
});
