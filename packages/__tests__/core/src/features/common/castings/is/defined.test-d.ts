import fn from '#core/features/common/castings/is/defined';

describe('#01 => is defined', () => {
  test('#01 => is a NonNullable guard', () =>
    expectTypeOf(fn).toEqualTypeOf<<T>(value?: T) => value is NonNullable<T>>());

  test('#02 => narrows a nullable value', () => {
    const value: string | null = 'a';
    expectTypeOf(fn(value) ? value : null).toEqualTypeOf<string | null>();
  });
});
