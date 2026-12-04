import * as _castings from '@bemedev/core/lib/globals/castings';

const is = _castings.objects.omit.is;

describe('#01 => omit is', () => {
  test('#01 => returns true without keys', () => expect(is({ a: 1 })).toBe(true));

  test('#02 => returns true when the key is absent', () =>
    expect(is({ a: 1 }, 'b')).toBe(true));

  test('#03 => returns false when the key is present', () =>
    expect(is({ a: 1 }, 'a')).toBe(false));

  test('#04 => returns false on the first present key', () =>
    expect(is({ a: 1, b: 2 }, 'z', 'b')).toBe(false));

  test('#05 => ignores nested keys', () =>
    expect(is({ nested: { a: 1 } }, 'a')).toBe(true));

  test('#06 => ignores inherited keys', () =>
    expect(is({ a: 1 }, 'toString')).toBe(true));
});
