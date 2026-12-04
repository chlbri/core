import * as _typings from '@bemedev/core/lib/globals/typings';

const indexes = _typings.arrays.indexes;

describe('#01 => typings indexes aggregate', () => {
  describe('#01 => callable', () => {
    test('#01 => lists a single index', () =>
      expectTypeOf(indexes(1)).toEqualTypeOf<[0]>());

    test('#02 => empty tuple yields an empty tuple', () =>
      expectTypeOf(indexes()).toEqualTypeOf<[]>());
  });

  describe('#02 => union', () => {
    test('#01 => three indexes', () =>
      expectTypeOf(indexes.union(1, 2, 3)).toEqualTypeOf<0 | 1 | 2>());

    test('#02 => two indexes', () =>
      expectTypeOf(indexes.union('a', 'b')).toEqualTypeOf<0 | 1>());
  });
});
