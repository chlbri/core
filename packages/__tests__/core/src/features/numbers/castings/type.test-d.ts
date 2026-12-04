import fn from '#core/features/numbers/castings/type';

test('#01 => references NumberConstructor', () =>
  expectTypeOf(fn).toEqualTypeOf<NumberConstructor>());

test('#02 => returns a number', () =>
  expectTypeOf(fn('42')).toEqualTypeOf<number>());
