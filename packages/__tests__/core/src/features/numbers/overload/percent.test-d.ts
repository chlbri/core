import '#core/features/numbers/overload/percent';

test('#01 => percent is a number', () =>
  expectTypeOf((10).percent).toEqualTypeOf<number>());

test('#02 => percent is available on a number literal', () =>
  expectTypeOf((0).percent).toEqualTypeOf<number>());
