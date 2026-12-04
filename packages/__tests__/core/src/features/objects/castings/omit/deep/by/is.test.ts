import * as _castings from '@bemedev/core/lib/globals/castings';

const is = _castings.objects.omit.deep.by.is;

describe('#01 => omit deep by is', () => {
  test('#01 => returns true without values', () => expect(is({ a: 1 })).toBe(true));

  test('#02 => returns true when absent at every depth', () =>
    expect(is({ n: { a: 1 } }, 9)).toBe(true));

  test('#03 => returns false when the value is at the root', () =>
    expect(is({ a: 1 }, 1)).toBe(false));

  test('#04 => returns false when the value is nested', () =>
    expect(is({ n: { a: 1 } }, 1)).toBe(false));

  test('#05 => matches null values', () =>
    expect(is({ n: { a: null } }, null as never)).toBe(false));

  test('#06 => compares array references', () => {
    const array = [1];
    expect(is({ a: array }, array as never)).toBe(false);
  });
});
