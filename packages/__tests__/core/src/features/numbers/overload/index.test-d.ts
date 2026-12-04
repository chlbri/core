import '#core/features/numbers/overload';

test('#01 => percent is a number', () =>
  expectTypeOf((10).percent).toEqualTypeOf<number>());

test('#02 => percentS is a string', () =>
  expectTypeOf((10).percentS).toEqualTypeOf<string>());
