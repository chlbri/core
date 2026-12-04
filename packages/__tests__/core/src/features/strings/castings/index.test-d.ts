import cast from '#core/features/strings/castings/index';

test('#01 => main returns a string', () =>
  expectTypeOf(cast('abc')).toEqualTypeOf<string>());

test('#02 => forceCast yields a string', () =>
  expectTypeOf(cast.forceCast(42)).toEqualTypeOf<string>());

test('#03 => dynamic keeps the literal', () =>
  expectTypeOf(cast.dynamic('abc')).toEqualTypeOf<'abc'>());
