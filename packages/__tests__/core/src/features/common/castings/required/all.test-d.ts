import fn from '#core/features/common/castings/required/all';
import deep from '#core/features/common/castings/required/deep';

describe('#01 => required all', () => {
  test('#01 => main removes undefined', () =>
    expectTypeOf(fn(1 as number | undefined)).toEqualTypeOf<number>());

  test('#02 => deep matches the standalone helper', () =>
    expectTypeOf(fn.deep).toEqualTypeOf<typeof deep>());

  test('#03 => deep removes nested undefined', () =>
    expectTypeOf(fn.deep({ a: 1 as number | undefined })).toEqualTypeOf<{
      a: number | undefined;
    }>());
});
