import fn from '#core/features/numbers/castings/MINUS_1';

test('#01 => is typed as number', () => expectTypeOf(fn).toEqualTypeOf<number>());
