import * as _typings from '@bemedev/core/lib/globals/typings';

const is = _typings.arrays.tuple.is;

describe('#01 => typings tuple is', () => {
  test('#01 => readonly tuple is true', () =>
    expectTypeOf(is([1, 2])).toEqualTypeOf<true>());

  test('#02 => non-array is false', () =>
    expectTypeOf(is('a')).toEqualTypeOf<false>());

  test('#03 => mutable array is true', () =>
    expectTypeOf(is([1, 2] as number[])).toEqualTypeOf<true>());

  test('#04 => object is false', () =>
    expectTypeOf(is({ a: 1 })).toEqualTypeOf<false>());
});
