import * as _typings from '@bemedev/core/lib/globals/typings';

const is = _typings.arrays.is;

describe('#01 => typings is', () => {
  test('#01 => mutable array is true', () =>
    expectTypeOf(is([1, 2])).toEqualTypeOf<true>());

  test('#02 => non-array is false', () =>
    expectTypeOf(is('a')).toEqualTypeOf<false>());

  test('#03 => readonly tuple is false', () =>
    expectTypeOf(is([1, 2] as const)).toEqualTypeOf<false>());

  test('#04 => empty array is true', () =>
    expectTypeOf(is([])).toEqualTypeOf<true>());
});
