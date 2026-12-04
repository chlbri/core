import { identity } from '#utils/identity';

describe('#01 => identity', () => {
  test('#00 => is a function', () => expect(typeof identity).toBe('function'));
  test('#01 => returns 1', () => expect(identity(1)).toBe(1));
  test('#02 => returns "a"', () => expect(identity('a')).toBe('a'));
  test('#03 => returns true', () => expect(identity(true)).toBe(true));
  test('#04 => returns null', () => expect(identity(null)).toBe(null));

  test('#05 => returns undefined', () =>
    expect(identity(undefined)).toBeUndefined());

  test('#06 => returns the same object', () => {
    const value = { a: 1 };
    expect(identity(value)).toBe(value);
  });

  test('#07 => returns the same function', () => {
    const value = () => 1;
    expect(identity(value)).toBe(value);
  });

  test('#08 => returns the same array', () => {
    const value = [1, 2];
    expect(identity(value)).toBe(value);
  });
});
