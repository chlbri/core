import fn from '#core/features/numbers/castings/ZERO';

test('#01 => is typed as number', () => expectTypeOf(fn).toEqualTypeOf<number>());
