import fn from '#core/features/common/typings/undefiny';

describe('#01 => typings undefiny', () => {
  test('#01 => widens a number with undefined', () =>
    expectTypeOf(fn(1)).toEqualTypeOf<number | undefined>());

  test('#02 => widens a string with undefined', () =>
    expectTypeOf(fn('a')).toEqualTypeOf<string | undefined>());

  test('#03 => explicit literal keeps undefined', () =>
    expectTypeOf(fn<1>()).toEqualTypeOf<1 | undefined>());

  test('#04 => no argument is unknown', () =>
    expectTypeOf(fn()).toEqualTypeOf<unknown>());
});
