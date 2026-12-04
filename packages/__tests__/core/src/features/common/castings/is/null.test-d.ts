import fn from '#core/features/common/castings/is/null';

describe('#01 => is null', () => {
  test('#01 => is a null guard', () =>
    expectTypeOf(fn).toEqualTypeOf<(value: unknown) => value is null>());

  test('#02 => returns a boolean', () =>
    expectTypeOf(fn(null)).toEqualTypeOf<boolean>());
});
