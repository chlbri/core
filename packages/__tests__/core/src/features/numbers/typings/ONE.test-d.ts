import fn from '#core/features/numbers/typings/ONE';

test('#01 => returns the literal 1', () => expectTypeOf(fn()).toEqualTypeOf<1>());
