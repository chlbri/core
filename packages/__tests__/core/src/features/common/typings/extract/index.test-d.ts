import fn from '#core/features/common/typings/extract/index';

describe('#01 => typings extract', () => {
  test('#01 => keeps a matched type', () =>
    expectTypeOf(fn('a' as string | number, 'a')).toEqualTypeOf<string>());

  test('#02 => keeps every matched type', () =>
    expectTypeOf(fn('a' as string | number, 'a', 1)).toEqualTypeOf<
      string | number
    >());

  test('#03 => no candidate yields never', () =>
    expectTypeOf(fn('a' as string | number)).toEqualTypeOf<never>());
});
