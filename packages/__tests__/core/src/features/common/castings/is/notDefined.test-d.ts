import fn from '#core/features/common/castings/is/notDefined';

describe('#01 => is not defined', () => {
  test('#01 => is a non-nullish guard', () =>
    expectTypeOf(fn).toEqualTypeOf<(value: unknown) => value is {}>());

  test('#02 => returns a boolean', () =>
    expectTypeOf(fn(null)).toEqualTypeOf<boolean>());
});
