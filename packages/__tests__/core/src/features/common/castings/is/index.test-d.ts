import defined from '#core/features/common/castings/is/defined';
import fn from '#core/features/common/castings/is/index';

describe('#01 => is index', () => {
  test('#01 => matches the defined guard', () =>
    expectTypeOf(fn).toEqualTypeOf<typeof defined>());

  test('#02 => is a NonNullable guard', () =>
    expectTypeOf(fn).toEqualTypeOf<<T>(value?: T) => value is NonNullable<T>>());
});
