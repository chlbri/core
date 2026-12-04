import * as _castings from '@bemedev/core/lib/globals/castings';

const toArray = _castings.arrays.toArray;

describe('#01 => toArray', () => {
  describe('#01 => base call', () => {
    test('#01 => wraps a single value', () => expect(toArray(1)).toEqual([1]));

    test('#02 => returns an array unchanged', () => {
      const array = [1, 2];
      expect(toArray(array)).toBe(array);
    });

    test('#03 => returns an empty array for undefined', () =>
      expect(toArray(undefined)).toEqual([]));

    test('#04 => returns an empty array for null', () =>
      expect(toArray(null)).toEqual([]));

    test('#05 => returns an empty array for 0', () =>
      expect(toArray(0)).toEqual([]));

    test('#06 => returns an empty array for an empty string', () =>
      expect(toArray('')).toEqual([]));

    test('#07 => returns an empty array for false', () =>
      expect(toArray(false)).toEqual([]));

    test('#08 => returns an empty array for NaN', () =>
      expect(toArray(NaN)).toEqual([]));

    test('#09 => wraps an object', () => {
      const object = { a: 1 };
      expect(toArray(object)).toEqual([object]);
    });

    test('#10 => keeps a readonly array reference', () => {
      const array = [1, 2] as const;
      expect(toArray(array)).toBe(array);
    });
  });

  describe('#02 => typed', () => {
    test('#01 => wraps a single value', () => expect(toArray.typed(1)).toEqual([1]));

    test('#02 => returns an array unchanged', () => {
      const array = [1, 2];
      expect(toArray.typed(array)).toBe(array);
    });

    test('#03 => returns an empty array for undefined', () =>
      expect(toArray.typed(undefined)).toEqual([]));

    test('#04 => returns an empty array for null', () =>
      expect(toArray.typed(null)).toEqual([]));

    test('#05 => wraps a string', () => expect(toArray.typed('a')).toEqual(['a']));
  });
});
