import * as _castings from '@bemedev/core/lib/globals/castings';

const _length = _castings.arrays._length;

describe('#01 => _length', () => {
  describe('#01 => callable', () => {
    test('#01 => counts the values', () => expect(_length(1, 2, 3)).toBe(3));
    test('#02 => counts zero values', () => expect(_length()).toBe(0));
  });

  describe('#02 => has', () => {
    test('#01 => matches a length', () => expect(_length.has(2)([1, 2])).toBe(true));

    test('#02 => rejects another length', () =>
      expect(_length.has(2)([1])).toBe(false));
  });
});
