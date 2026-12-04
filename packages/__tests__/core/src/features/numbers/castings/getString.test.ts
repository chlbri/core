import * as _castings from '@bemedev/core/lib/globals/castings';

const fn = _castings.numbers.getString;

describe('#01 => getString', () => {
  test('#01 => converts an integer', () => expect(fn(42)).toBe('42'));
  test('#02 => converts a decimal', () => expect(fn(3.5)).toBe('3.5'));
  test('#03 => converts a negative number', () => expect(fn(-7)).toBe('-7'));
  test('#04 => returns a string unchanged', () => expect(fn('abc')).toBe('abc'));
});
