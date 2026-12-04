import * as _typings from '@bemedev/core/lib/globals/typings';

const typings = _typings.arrays;

describe('#01 => typings aggregate', () => {
  describe('#01 => callable', () => {
    test('#01 => yields an unknown array', () =>
      expectTypeOf(typings([1, 2])).toEqualTypeOf<unknown[]>());

    test('#02 => yields an unknown array with no value', () =>
      expectTypeOf(typings()).toEqualTypeOf<unknown[]>());
  });

  describe('#02 => low', () => {
    test('#01 => numbers become a number array', () =>
      expectTypeOf(typings.low(1, 2)).toEqualTypeOf<number[]>());

    test('#02 => strings become a string array', () =>
      expectTypeOf(typings.low('a')).toEqualTypeOf<string[]>());
  });

  describe('#03 => is', () => {
    test('#01 => mutable array is true', () =>
      expectTypeOf(typings.is([1])).toEqualTypeOf<true>());

    test('#02 => string is false', () =>
      expectTypeOf(typings.is('a')).toEqualTypeOf<false>());
  });

  describe('#04 => indexes', () => {
    test('#01 => lists a single index', () =>
      expectTypeOf(typings.indexes(1)).toEqualTypeOf<[0]>());

    test('#02 => unions the indexes', () =>
      expectTypeOf(typings.indexes.union(1, 2, 3)).toEqualTypeOf<0 | 1 | 2>());
  });

  describe('#05 => _length', () => {
    test('#01 => reads the length', () =>
      expectTypeOf(typings._length([1, 2, 3])).toEqualTypeOf<3>());

    test('#02 => reads an empty length', () =>
      expectTypeOf(typings._length([])).toEqualTypeOf<0>());
  });

  describe('#06 => tuple', () => {
    test('#01 => captures a tuple', () =>
      expectTypeOf(typings.tuple(1, 'a')).toEqualTypeOf<readonly [1, 'a']>());

    test('#02 => repeats a value', () =>
      expectTypeOf(typings.tuple.number('a', 2)).toEqualTypeOf<['a', 'a']>());

    test('#03 => checks a readonly tuple', () =>
      expectTypeOf(typings.tuple.is([1])).toEqualTypeOf<true>());
  });

  describe('#07 => reduce', () => {
    test('#01 => extracts the element type', () =>
      expectTypeOf(typings.reduce([1, 2])).toEqualTypeOf<number>());

    test('#02 => unwraps nested arrays', () =>
      expectTypeOf(typings.reduce.deep([[[1]]])).toEqualTypeOf<number>());
  });

  describe('#08 => reverse', () => {
    test('#01 => reverses a literal tuple', () =>
      expectTypeOf(typings.reverse<[1, 2, 3]>(1, 2, 3)).toEqualTypeOf<[3, 2, 1]>());

    test('#02 => keeps an array type', () =>
      expectTypeOf(typings.reverse<string[]>('a')).toEqualTypeOf<string[]>());
  });

  describe('#09 => toArray', () => {
    test('#01 => wraps a string', () =>
      expectTypeOf(typings.toArray('a')).toEqualTypeOf<
        ReadonlyArray<string> | string[]
      >());

    test('#02 => wraps a number', () =>
      expectTypeOf(typings.toArray(1)).toEqualTypeOf<
        ReadonlyArray<number> | number[]
      >());
  });

  describe('#10 => freeze', () => {
    test('#01 => freezes a tuple', () =>
      expectTypeOf(typings.freeze(1, 2)).toEqualTypeOf<readonly [1, 2]>());

    test('#02 => freezes a string tuple', () =>
      expectTypeOf(typings.freeze('a')).toEqualTypeOf<readonly ['a']>());
  });

  describe('#11 => extract', () => {
    test('#01 => keeps a literal', () =>
      expectTypeOf(typings.extract([1, 2, 'a'], 1)).toEqualTypeOf<[1]>());

    test('#02 => keeps nothing without match', () =>
      expectTypeOf(typings.extract(['a', 'b'])).toEqualTypeOf<[]>());
  });

  describe('#12 => exclude', () => {
    test('#01 => removes a literal', () =>
      expectTypeOf(typings.exclude([1, 2, 'a'], 1)).toEqualTypeOf<[2, 'a']>());

    test('#02 => keeps everything without excludes', () =>
      expectTypeOf(typings.exclude(['a', 'b'])).toEqualTypeOf<['a', 'b']>());
  });

  describe('#13 => forceCast', () => {
    test('#01 => yields an unknown array', () =>
      expectTypeOf(typings.forceCast()).toEqualTypeOf<unknown[]>());

    test('#02 => ignores the argument', () =>
      expectTypeOf(typings.forceCast(42)).toEqualTypeOf<unknown[]>());
  });

  describe('#14 => dynamic', () => {
    test('#01 => keeps a tuple', () =>
      expectTypeOf(typings.dynamic<[1, 2]>([1, 2])).toEqualTypeOf<[1, 2]>());

    test('#02 => keeps an array', () =>
      expectTypeOf(typings.dynamic<string[]>(['a'])).toEqualTypeOf<string[]>());
  });

  describe('#15 => type', () => {
    test('#01 => is the unknown array type', () =>
      expectTypeOf(typings.type).toEqualTypeOf<unknown[]>());

    test('#02 => equals a mutable unknown array', () =>
      expectTypeOf<typeof typings.type>().toEqualTypeOf<Array<unknown>>());
  });
});
