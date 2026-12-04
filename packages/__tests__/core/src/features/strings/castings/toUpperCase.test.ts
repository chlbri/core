import * as _castings from '@bemedev/core/lib/globals/castings';

const toUpperCase = _castings.strings.toUpperCase;

describe('#01 => toUpperCase', () => {
  test('#01 => uppercases a word', () => {
    expect(toUpperCase('abc')).toBe('ABC');
  });

  test('#02 => uppercases mixed case', () => {
    expect(toUpperCase('aBcD')).toBe('ABCD');
  });

  test('#03 => keeps uppercase unchanged', () => {
    expect(toUpperCase('ABC')).toBe('ABC');
  });

  test('#04 => handles an empty string', () => {
    expect(toUpperCase('')).toBe('');
  });
});
