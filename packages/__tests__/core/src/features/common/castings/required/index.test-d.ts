import fn from '#core/features/common/castings/required/index';

describe('#01 => required cast', () => {
  test('#01 => removes undefined', () =>
    expectTypeOf(fn(1 as number | undefined)).toEqualTypeOf<number>());

  test('#02 => keeps a plain type', () =>
    expectTypeOf(fn('a')).toEqualTypeOf<string>());

  test('#03 => undefined becomes never', () =>
    expectTypeOf(fn(undefined as undefined)).toEqualTypeOf<never>());
});
