import fn from '#core/features/numbers/typings/MINUS_1';

test('#01 => returns the literal -1', () => expectTypeOf(fn()).toEqualTypeOf<-1>());
