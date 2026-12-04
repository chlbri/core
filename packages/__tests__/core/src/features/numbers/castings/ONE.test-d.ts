import fn from '#core/features/numbers/castings/ONE';

test('#01 => is typed as number', () => expectTypeOf(fn).toEqualTypeOf<number>());
