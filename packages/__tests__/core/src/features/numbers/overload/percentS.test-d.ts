import '#core/features/numbers/overload/percentS';

test('#01 => percentS is a string', () =>
  expectTypeOf((10).percentS).toEqualTypeOf<string>());

test('#02 => percentS is available on a number literal', () =>
  expectTypeOf((0).percentS).toEqualTypeOf<string>());
