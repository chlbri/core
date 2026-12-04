import * as _castings from '@bemedev/core/lib/globals/castings';

const fn = _castings.numbers;

describe('#01 => number cast', () => {
  test('#00 => is a function', () => expect(typeof fn).toBe('function'));
  test('#01 => returns the given number', () => expect(fn(42)).toBe(42));
  test('#02 => returns a negative number', () => expect(fn(-3)).toBe(-3));

  test('#03 => forceCast returns the input value', () => {
    expect(fn.forceCast('a')).toBe('a');
  });

  test('#04 => dynamic returns the input number', () => {
    expect(fn.dynamic(7)).toBe(7);
  });
});
