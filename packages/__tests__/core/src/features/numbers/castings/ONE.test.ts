import fn from '#core/features/numbers/castings/ONE';

test('#01 => is 1', () => expect(fn).toBe(1));
test('#02 => is a number', () => expect(typeof fn).toBe('number'));
