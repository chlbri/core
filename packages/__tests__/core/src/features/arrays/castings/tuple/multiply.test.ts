import * as _castings from '@bemedev/core/lib/globals/castings';

const multiply = _castings.arrays.tuple.multiply;

describe('#01 => multiply', () => {
  test('#01 => repeats a string three times', () =>
    expect(multiply('a', 3)).toEqual(['a', 'a', 'a']));

  test('#02 => repeats a number twice', () =>
    expect(multiply(7, 2)).toEqual([7, 7]));

  test('#03 => returns an empty array for zero', () =>
    expect(multiply('a', 0)).toEqual([]));

  test('#04 => returns a single copy', () =>
    expect(multiply(true, 1)).toEqual([true]));

  test('#05 => repeats the same reference', () => {
    const object = { a: 1 };
    const result = multiply(object, 2);
    expect(result[0]).toBe(result[1]);
  });
});
