import * as _typings from '@bemedev/core/lib/globals/typings';

const union = _typings.arrays.indexes.union;

describe('#01 => typings indexes union', () => {
  test('#01 => three indexes', () =>
    expectTypeOf(union(1, 2, 3)).toEqualTypeOf<0 | 1 | 2>());

  test('#02 => two indexes', () =>
    expectTypeOf(union('a', 'b')).toEqualTypeOf<0 | 1>());

  test('#03 => empty tuple yields never', () =>
    expectTypeOf(union()).toEqualTypeOf<never>());
});
