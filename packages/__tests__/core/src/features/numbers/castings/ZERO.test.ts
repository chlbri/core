import fn from '#core/features/numbers/castings/ZERO';

test('#01 => is 0', () => expect(fn).toBe(0));
test('#02 => is not negative zero', () => expect(Object.is(fn, -0)).toBe(false));
