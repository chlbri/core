import * as _castings from '@bemedev/core/lib/globals/castings';

const fn = _castings.common.defaulted;

describe('#01 => defaulted runtime', () => {
  test('#01 => is a function', () => expect(typeof fn).toBe('function'));
  test('#02 => keeps a defined value', () =>
    expect(fn<string, string>('a', 'b')).toBe('a'));

  test('#03 => falls back for undefined', () =>
    expect(fn(undefined, 'b')).toBe('b'));

  test('#04 => falls back for null', () => expect(fn(null, 'b')).toBe('b'));
  test('#05 => keeps false', () =>
    expect(fn<boolean, boolean>(false, true)).toBe(false));
  test('#06 => keeps zero', () => expect(fn<number, number>(0, 1)).toBe(0));
  test('#07 => keeps an empty string', () =>
    expect(fn<string, string>('', 'b')).toBe(''));
  test('#08 => keeps NaN', () => expect(fn(NaN, 1)).toBe(NaN));

  test('#09 => keeps the same object reference', () => {
    const value = { a: 1 };
    expect(fn(value, { a: 2 })).toBe(value);
  });
});
