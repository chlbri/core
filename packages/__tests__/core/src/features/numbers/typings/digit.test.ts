import * as _typings from '@bemedev/core/lib/globals/typings';

const fn = _typings.numbers.digit;

describe('#01 => digit typing', () => {
  test('#00 => is a function', () => expect(typeof fn).toBe('function'));
  test('#01 => main call returns undefined', () => expect(fn(5)).toBeUndefined());

  test('#02 => is returns undefined', () => {
    expect(fn.is(5)).toBeUndefined();
  });
});
