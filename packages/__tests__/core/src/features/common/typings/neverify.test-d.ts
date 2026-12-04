import fn from '#core/features/common/typings/neverify';

describe('#01 => typings neverify', () => {
  test('#01 => yields false for a string', () =>
    expectTypeOf(fn('a')).toEqualTypeOf<false>());

  test('#02 => yields false for a number', () =>
    expectTypeOf(fn(1)).toEqualTypeOf<false>());

  test('#03 => explicit never yields never', () =>
    expectTypeOf(fn<never>()).toEqualTypeOf<never>());

  test('#04 => no argument yields false', () =>
    expectTypeOf(fn()).toEqualTypeOf<false>());
});
