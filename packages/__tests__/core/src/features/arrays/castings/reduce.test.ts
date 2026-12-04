import * as _castings from '@bemedev/core/lib/globals/castings';

const reduce = _castings.arrays.reduce;

describe('#01 => reduce', () => {
  test('#01 => unwraps a one-element array', () => expect(reduce([42])).toBe(42));

  test('#02 => returns the first element of a longer array', () =>
    expect(reduce([1, 2, 3])).toBe(1));

  test('#03 => returns a string unchanged', () => expect(reduce('abc')).toBe('abc'));
  test('#04 => returns a number unchanged', () => expect(reduce(7)).toBe(7));

  test('#05 => returns undefined for undefined', () =>
    expect(reduce(undefined)).toBe(undefined));

  test('#06 => returns the first undefined element', () =>
    expect(reduce([undefined])).toBe(undefined));

  test('#07 => unwraps a readonly one-element tuple', () =>
    expect(reduce([9] as const)).toBe(9));

  test('#08 => returns an object unchanged', () => {
    const object = { a: 1 };
    expect(reduce(object)).toBe(object);
  });
});
