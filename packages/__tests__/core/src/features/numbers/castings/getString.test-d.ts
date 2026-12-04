import fn from '#core/features/numbers/castings/getString';

test('#01 => converts an integer literal', () =>
  expectTypeOf(fn(42)).toEqualTypeOf<'42'>());

test('#02 => converts a string literal', () =>
  expectTypeOf(fn('a')).toEqualTypeOf<'a'>());

test('#03 => converts a decimal literal', () =>
  expectTypeOf(fn(3.5)).toEqualTypeOf<'3.5'>());
