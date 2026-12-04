import fn from '#core/features/common/castings/_unknown';

describe('#01 => unknown cast', () => {
  test('#01 => matches the generic signature', () =>
    expectTypeOf(fn).toEqualTypeOf<<T>(value?: unknown) => T>());

  test('#02 => explicit generic types the result', () =>
    expectTypeOf(fn<number>('x')).toEqualTypeOf<number>());

  test('#03 => default inference is unknown', () =>
    expectTypeOf(fn('x')).toEqualTypeOf<unknown>());
});
