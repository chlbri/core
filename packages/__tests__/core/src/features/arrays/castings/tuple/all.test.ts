import * as _castings from '@bemedev/core/lib/globals/castings';

const tuple = _castings.arrays.tuple;

describe('#01 => tuple aggregate', () => {
  describe('#01 => callable', () => {
    test('#01 => keeps the values', () => expect(tuple(1, 2)).toEqual([1, 2]));
    test('#02 => returns an empty array', () => expect(tuple()).toEqual([]));
  });

  describe('#02 => multiply', () => {
    test('#01 => repeats a value', () =>
      expect(tuple.multiply('a', 2)).toEqual(['a', 'a']));

    test('#02 => returns an empty array for zero', () =>
      expect(tuple.multiply(1, 0)).toEqual([]));
  });

  describe('#03 => is', () => {
    test('#01 => detects an array', () => expect(tuple.is([1])).toBe(true));
    test('#02 => rejects other values', () => expect(tuple.is('a')).toBe(false));
  });

  describe('#04 => permutations', () => {
    test('#01 => returns the permutations', () =>
      expect(tuple.permutations(1, 2)).toEqual([
        [1, 2],
        [2, 1],
      ]));

    test('#02 => strict returns the permutations', () =>
      expect(tuple.permutations.strict(1)).toEqual([[1]]));
  });
});
