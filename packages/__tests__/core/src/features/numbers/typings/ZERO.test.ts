import fn from '#core/features/numbers/typings/ZERO';

test('#01 => is a function', () => expect(typeof fn).toBe('function'));
test('#02 => returns undefined', () => expect(fn()).toBeUndefined());
