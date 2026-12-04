import * as _castings from '@bemedev/core/lib/globals/castings';

const castings = _castings.arrays;

describe('#01 => castings', () => {
  describe('#01 => callable', () => {
    test('#01 => collects values', () =>
      expect(castings(1, 2, 3)).toEqual([1, 2, 3]));

    test('#02 => returns an empty array', () => expect(castings()).toEqual([]));
  });

  describe('#02 => low', () => {
    test('#01 => collects values', () => expect(castings.low(1, 2)).toEqual([1, 2]));
    test('#02 => returns an empty array', () => expect(castings.low()).toEqual([]));
  });

  describe('#03 => is', () => {
    test('#01 => detects an array', () => expect(castings.is([1])).toBe(true));
    test('#02 => rejects a string', () => expect(castings.is('a')).toBe(false));
  });

  describe('#04 => indexes', () => {
    test('#01 => returns the indexes', () =>
      expect(castings.indexes('a', 'b')).toEqual([0, 1]));

    test('#02 => returns an empty array', () =>
      expect(castings.indexes()).toEqual([]));
  });

  describe('#05 => _length', () => {
    test('#01 => reads the length', () => expect(castings._length(1, 2, 3)).toBe(3));

    test('#02 => has matches the length', () =>
      expect(castings._length.has(2)([1, 2])).toBe(true));
  });

  describe('#06 => tuple', () => {
    test('#01 => keeps the values', () =>
      expect(castings.tuple(1, 2)).toEqual([1, 2]));

    test('#02 => multiplies a value', () =>
      expect(castings.tuple.multiply('a', 2)).toEqual(['a', 'a']));
  });

  describe('#07 => tuple.is', () => {
    test('#01 => detects an array', () =>
      expect(castings.tuple.is([1, 2])).toBe(true));

    test('#02 => rejects other values', () =>
      expect(castings.tuple.is('a')).toBe(false));
  });

  describe('#08 => tuple.permutations', () => {
    test('#01 => returns the permutations', () =>
      expect(castings.tuple.permutations(1, 2)).toEqual([
        [1, 2],
        [2, 1],
      ]));

    test('#02 => strict returns the permutations', () =>
      expect(castings.tuple.permutations.strict(1)).toEqual([[1]]));
  });

  describe('#09 => reduce', () => {
    test('#01 => unwraps a one-element array', () =>
      expect(castings.reduce([42])).toBe(42));

    test('#02 => keeps a value unchanged', () =>
      expect(castings.reduce('a')).toBe('a'));
  });

  describe('#10 => toArray', () => {
    test('#01 => wraps a single value', () =>
      expect(castings.toArray(1)).toEqual([1]));

    test('#02 => typed wraps a single value', () =>
      expect(castings.toArray.typed(1)).toEqual([1]));
  });

  describe('#11 => reverse', () => {
    test('#01 => reverses the values', () =>
      expect(castings.reverse(1, 2)).toEqual([2, 1]));

    test('#02 => returns an empty array', () =>
      expect(castings.reverse()).toEqual([]));
  });

  describe('#12 => freeze', () => {
    test('#01 => freezes the tuple', () =>
      expect(Object.isFrozen(castings.freeze(1))).toBe(true));

    test('#02 => keeps the values', () =>
      expect(castings.freeze(1, 2)).toEqual([1, 2]));
  });

  describe('#13 => extract', () => {
    test('#01 => keeps a value', () =>
      expect(castings.extract([1, 2], 1)).toEqual([1]));

    test('#02 => keeps nothing without match', () =>
      expect(castings.extract([1, 2], 3 as never)).toEqual([]));
  });

  describe('#14 => exclude', () => {
    test('#01 => removes a value', () =>
      expect(castings.exclude([1, 2], 1)).toEqual([2]));

    test('#02 => keeps every value without excludes', () =>
      expect(castings.exclude([1, 2])).toEqual([1, 2]));
  });

  describe('#15 => forceCast', () => {
    test('#01 => returns the same reference', () => {
      const array = [1, 2];
      expect(castings.forceCast<number>(array)).toBe(array);
    });

    test('#02 => returns a primitive untouched', () =>
      expect(castings.forceCast<number>(1) as unknown).toBe(1));
  });

  describe('#16 => dynamic', () => {
    test('#01 => returns the same reference', () => {
      const array = [1, 2];
      expect(castings.dynamic(array)).toBe(array);
    });

    test('#02 => keeps the values', () =>
      expect(castings.dynamic([1, 2])).toEqual([1, 2]));
  });

  describe('#17 => type', () => {
    test('#01 => equals the Array constructor', () =>
      expect(castings.type).toBe(Array));

    test('#02 => creates an array from values', () =>
      expect(castings.type(1, 2)).toEqual([1, 2]));
  });

  describe('#18 => members', () => {
    test('#01 => low is a function', () =>
      expect(typeof castings.low).toBe('function'));

    test('#02 => is is a function', () =>
      expect(typeof castings.is).toBe('function'));

    test('#03 => indexes is a function', () =>
      expect(typeof castings.indexes).toBe('function'));

    test('#04 => _length is a function', () =>
      expect(typeof castings._length).toBe('function'));

    test('#05 => tuple is a function', () =>
      expect(typeof castings.tuple).toBe('function'));

    test('#06 => reduce is a function', () =>
      expect(typeof castings.reduce).toBe('function'));

    test('#07 => toArray is a function', () =>
      expect(typeof castings.toArray).toBe('function'));

    test('#08 => reverse is a function', () =>
      expect(typeof castings.reverse).toBe('function'));

    test('#09 => freeze is a function', () =>
      expect(typeof castings.freeze).toBe('function'));

    test('#10 => extract is a function', () =>
      expect(typeof castings.extract).toBe('function'));

    test('#11 => exclude is a function', () =>
      expect(typeof castings.exclude).toBe('function'));

    test('#12 => forceCast is a function', () =>
      expect(typeof castings.forceCast).toBe('function'));

    test('#13 => dynamic is a function', () =>
      expect(typeof castings.dynamic).toBe('function'));

    test('#14 => type is the Array constructor', () =>
      expect(castings.type).toBe(Array));
  });
});
