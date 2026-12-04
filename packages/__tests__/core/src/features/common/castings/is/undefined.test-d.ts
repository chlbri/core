import fn from '#core/features/common/castings/is/undefined';

describe('#01 => is undefined', () => {
  test('#01 => is an undefined guard', () =>
    expectTypeOf(fn).toEqualTypeOf<(value: unknown) => value is undefined>());

  test('#02 => returns a boolean', () =>
    expectTypeOf(fn(undefined)).toEqualTypeOf<boolean>());
});
