import * as _castings from '@bemedev/core/lib/globals/castings';

const is = _castings.objects.require.is.deep;

describe('#01 => require is deep', () => {
  test('#01 => accepts a fully defined object', () =>
    expect(is({ a: 1, n: { b: 2 } })).toBe(true));

  test('#02 => rejects a nested undefined', () =>
    expect(is({ n: { b: undefined } })).toBe(false));

  test('#03 => rejects a nested null', () =>
    expect(is({ n: { b: null } })).toBe(false));

  test('#04 => rejects a null array item', () => expect(is([1, null])).toBe(false));
  test('#05 => accepts defined arrays', () => expect(is([1, 'a'])).toBe(true));

  test('#06 => rejects a nested undefined in an array', () =>
    expect(is([{ a: undefined }])).toBe(false));

  test('#07 => accepts falsy values', () =>
    expect(is({ a: 0, b: false })).toBe(true));
});
