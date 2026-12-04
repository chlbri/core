import * as _castings from '@bemedev/core/lib/globals/castings';

const arrayType = _castings.arrays.type;

describe('#01 => type', () => {
  test('#01 => equals the Array constructor', () => expect(arrayType).toBe(Array));

  test('#02 => creates an array from values', () =>
    expect(arrayType(1, 2, 3)).toEqual([1, 2, 3]));

  test('#03 => creates an empty array', () => expect(arrayType()).toEqual([]));

  test('#04 => creates a sparse array from a length', () =>
    expect(arrayType(3)).toHaveLength(3));

  test('#05 => creates an array detected by isArray', () =>
    expect(Array.isArray(arrayType(1))).toBe(true));
});
