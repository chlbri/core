import * as _castings from '@bemedev/core/lib/globals/castings';

const permutations = _castings.arrays.tuple.permutations;

describe('#01 => permutations aggregate', () => {
  describe('#01 => callable', () => {
    test('#01 => returns the permutations', () =>
      expect(permutations(1, 2)).toEqual([
        [1, 2],
        [2, 1],
      ]));

    test('#02 => returns an empty array', () => expect(permutations()).toEqual([]));
  });

  describe('#02 => strict', () => {
    test('#01 => returns the permutations', () =>
      expect(permutations.strict(1, 2)).toEqual([
        [1, 2],
        [2, 1],
      ]));

    test('#02 => returns an empty array', () =>
      expect(permutations.strict()).toEqual([]));
  });
});
