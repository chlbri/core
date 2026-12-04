import * as _castings from '@bemedev/core/lib/globals/castings';

const is = _castings.objects.require.is;

describe('#01 => require is', () => {
  test('#01 => accepts a fully defined object', () =>
    expect(is({ a: 1, b: 'x' })).toBe(true));

  test('#02 => accepts an empty object', () => expect(is({})).toBe(true));

  test('#03 => rejects an undefined value', () =>
    expect(is({ a: undefined })).toBe(false));

  test('#04 => rejects a null value', () => expect(is({ a: null })).toBe(false));

  test('#05 => accepts falsy values', () =>
    expect(is({ a: 0, b: '', c: false })).toBe(true));

  test('#06 => ignores nested content', () =>
    expect(is({ a: { b: undefined } })).toBe(true));

  test('#07 => accepts NaN', () => expect(is({ a: NaN })).toBe(true));
});
