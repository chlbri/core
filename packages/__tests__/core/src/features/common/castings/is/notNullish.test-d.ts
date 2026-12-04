import fn from '#core/features/common/castings/is/notNullish';

describe('#01 => is not nullish', () => {
  test('#01 => is a non-nullish guard', () =>
    expectTypeOf(fn).toEqualTypeOf<(value: unknown) => value is {}>());

  test('#02 => returns a boolean', () =>
    expectTypeOf(fn(null)).toEqualTypeOf<boolean>());
});
