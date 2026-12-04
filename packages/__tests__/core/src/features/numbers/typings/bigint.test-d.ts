import fn from '#core/features/numbers/typings/bigint';

test('#01 => main call returns a bigint', () =>
  expectTypeOf(fn(1n)).toEqualTypeOf<bigint>());

test('#02 => is is true for a bigint', () =>
  expectTypeOf(fn.is(1n)).toEqualTypeOf<true>());

test('#03 => is is false for a number', () =>
  expectTypeOf(fn.is(1)).toEqualTypeOf<false>());
