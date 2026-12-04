import * as _typings from '@bemedev/core/lib/globals/typings';

const fn = _typings.numbers.getString;

describe('#01 => getString typing', () => {
  test('#00 => is a function', () => expect(typeof fn).toBe('function'));
  test('#01 => returns undefined', () => expect(fn(42)).toBeUndefined());
});
