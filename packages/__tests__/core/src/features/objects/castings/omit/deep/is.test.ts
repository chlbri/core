import * as _castings from '@bemedev/core/lib/globals/castings';

const is = _castings.objects.omit.deep.is;

describe('#01 => omit deep is', () => {
  test('#01 => returns true without keys', () => expect(is({ a: 1 })).toBe(true));

  test('#02 => returns true when absent at every depth', () =>
    expect(is({ n: { a: 1 } }, 'z')).toBe(true));

  test('#03 => returns false when the key is at the root', () =>
    expect(is({ a: 1 }, 'a')).toBe(false));

  test('#04 => returns false when the key is nested', () =>
    expect(is({ n: { a: 1 } }, 'a')).toBe(false));

  test('#05 => returns false when deeply nested', () =>
    expect(is({ a: { b: { c: 1 } } }, 'c')).toBe(false));

  test('#06 => ignores keys inside arrays', () =>
    expect(is({ a: [{ b: 1 }] }, 'b')).toBe(true));
});
