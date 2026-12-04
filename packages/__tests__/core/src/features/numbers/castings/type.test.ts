import * as _castings from '@bemedev/core/lib/globals/castings';

const fn = _castings.numbers.type;

describe('#01 => type', () => {
  test('#01 => references the Number constructor', () => expect(fn).toBe(Number));

  test('#02 => coerces a numeric string', () => {
    expect(fn('42')).toBe(42);
  });

  test('#03 => coerces an empty string to 0', () => {
    expect(fn('')).toBe(0);
  });

  test('#04 => coerces true to 1', () => {
    expect(fn(true)).toBe(1);
  });
});
