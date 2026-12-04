import fn from '#core/features/common/castings/is/notNull';

describe('#01 => is not null', () => {
  test('#01 => is a non-null guard', () =>
    expectTypeOf(fn).toEqualTypeOf<(value: unknown) => value is {} | undefined>());

  test('#02 => returns a boolean', () =>
    expectTypeOf(fn(null)).toEqualTypeOf<boolean>());
});
