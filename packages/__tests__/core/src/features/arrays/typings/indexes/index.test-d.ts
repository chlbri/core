import * as _typings from '@bemedev/core/lib/globals/typings';

const indexes = _typings.arrays.indexes;

describe('#01 => typings indexes', () => {
  test('#01 => lists a single index', () =>
    expectTypeOf(indexes(1)).toEqualTypeOf<[0]>());

  test('#02 => lists two indexes', () =>
    expectTypeOf(indexes(1, 2)).toEqualTypeOf<[0, 1]>());

  test('#03 => empty tuple yields an empty tuple', () =>
    expectTypeOf(indexes()).toEqualTypeOf<[]>());
});
