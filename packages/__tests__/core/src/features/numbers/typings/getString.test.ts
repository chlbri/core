import fn from '#core/features/numbers/typings/getString';

describe('#01 => getString typing', () => {
  test('#00 => is a function', () => expect(typeof fn).toBe('function'));
  test('#01 => returns undefined', () => expect(fn(42)).toBeUndefined());
});
