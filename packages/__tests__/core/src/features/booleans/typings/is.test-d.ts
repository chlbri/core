import * as _typings from '@bemedev/core/lib/globals/typings';

const is = _typings.booleans.is;

describe('#01 => is', () => {
  test('#01 => matches the expected signature', () =>
    expectTypeOf(is).toEqualTypeOf<<T>(_: T) => T extends boolean ? true : false>());
  test('#02 => true is boolean', () => expectTypeOf(is(true)).toEqualTypeOf<true>());
  test('#03 => false is boolean', () =>
    expectTypeOf(is(false)).toEqualTypeOf<true>());
  test('#04 => a number is not boolean', () =>
    expectTypeOf(is(0)).toEqualTypeOf<false>());
  test('#05 => a string is not boolean', () =>
    expectTypeOf(is('x')).toEqualTypeOf<false>());
  test('#06 => null is not boolean', () =>
    expectTypeOf(is(null)).toEqualTypeOf<false>());
  test('#07 => explicit boolean is boolean', () =>
    expectTypeOf(is<boolean>(true)).toEqualTypeOf<true>());
});
