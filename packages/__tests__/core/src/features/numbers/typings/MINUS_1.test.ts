import fn from '#core/features/numbers/typings/MINUS_1';

test('#01 => is a function', () => expect(typeof fn).toBe('function'));
test('#02 => returns undefined', () => expect(fn()).toBeUndefined());
