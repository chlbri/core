import is from '@bemedev/core/lib/features/arrays/castings/tuple/is';

describe('#01 => tuple is', () => {
  const numbers = is<number>(
    (value: unknown): value is number => typeof value === 'number',
  );

  test('#00 => returns a function', () => expect(typeof numbers).toBe('function'));
  test('#01 => matches numbers', () => expect(numbers([1, 2])).toBe(true));
  test('#02 => matches an empty array', () => expect(numbers([])).toBe(true));

  test('#03 => rejects a non-number element', () =>
    expect(numbers([1, 'a'])).toBe(false));

  test('#04 => rejects a non-array', () => expect(numbers('abc')).toBe(false));
  test('#05 => rejects null', () => expect(numbers(null)).toBe(false));
});
