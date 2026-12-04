import { _unknown } from '#utils/_unknown';

describe('#01 => _unknown', () => {
  test('#00 => is a function', () => expect(typeof _unknown).toBe('function'));
  test('#01 => returns 1', () => expect(_unknown<number>(1)).toBe(1));
  test('#02 => returns "a"', () => expect(_unknown<string>('a')).toBe('a'));
  test('#03 => returns true', () => expect(_unknown<boolean>(true)).toBe(true));
  test('#04 => returns null', () => expect(_unknown<null>(null)).toBe(null));

  test('#05 => returns undefined by default', () =>
    expect(_unknown()).toBeUndefined());

  test('#06 => returns the same object', () => {
    const value = { a: 1 };
    expect(_unknown(value)).toBe(value);
  });

  test('#07 => returns the same function', () => {
    const value = () => 1;
    expect(_unknown(value)).toBe(value);
  });

  test('#08 => returns the same array', () => {
    const value = [1, 2];
    expect(_unknown(value)).toBe(value);
  });
});
