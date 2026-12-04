import * as _castings from '@bemedev/core/lib/globals/castings';

const fn = _castings.numbers.digit;

describe('#01 => digit cast', () => {
  const digit = fn();

  test('#00 => is a builder function', () => expect(typeof fn).toBe('function'));
  test('#01 => returns the given digit', () => expect(digit(5)).toBe(5));
  test('#02 => returns zero', () => expect(digit(0)).toBe(0));
  test('#03 => is accepts the first digit', () => expect(digit.is(0)).toBe(true));
  test('#04 => is accepts the last digit', () => expect(digit.is(9)).toBe(true));
  test('#05 => is rejects ten', () => expect(digit.is(10)).toBe(false));

  test('#06 => is rejects a negative number', () =>
    expect(digit.is(-1)).toBe(false));

  test('#07 => is rejects a numeric string', () =>
    expect(digit.is('5')).toBe(false));
});
