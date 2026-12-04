import fn from '#core/features/numbers/typings/ZERO';

test('#01 => returns the literal 0', () => expectTypeOf(fn()).toEqualTypeOf<0>());
