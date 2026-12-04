import * as _typings from '@bemedev/core/lib/globals/typings';

const fn = _typings.common.required.is;

describe('#01 => typings required is', () => {
  test('#01 => true for a string', () =>
    expectTypeOf(fn('a')).toEqualTypeOf<true>());

  test('#02 => true for a number', () => expectTypeOf(fn(1)).toEqualTypeOf<true>());

  test('#03 => false for undefined', () =>
    expectTypeOf(fn(undefined as undefined)).toEqualTypeOf<false>());

  test('#04 => false for null', () =>
    expectTypeOf(fn(null as null)).toEqualTypeOf<false>());

  test('#05 => boolean for a nullable union', () =>
    expectTypeOf(fn(undefined as string | undefined)).toEqualTypeOf<boolean>());
});
