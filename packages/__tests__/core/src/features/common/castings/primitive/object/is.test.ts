import * as _castings from '@bemedev/core/lib/globals/castings';

const fn = _castings.common.primitive.object.is;

describe('#01 => is primitive object', () => {
  test('#01 => accepts a primitive', () => expect(fn(1)).toBe(true));
  test('#02 => accepts null', () => expect(fn(null)).toBe(true));
  test('#03 => accepts an empty object', () => expect(fn({})).toBe(true));

  test('#04 => accepts a nested object', () =>
    expect(fn({ a: { b: [1, 'c'] } })).toBe(true));

  test('#05 => accepts an array', () => expect(fn([1, [2]])).toBe(true));

  test('#06 => rejects a function value', () =>
    expect(fn({ a: () => 1 })).toBe(false));

  test('#07 => rejects a function', () => expect(fn(() => 1)).toBe(false));
  test('#08 => rejects a Date', () => expect(fn(new Date())).toBe(false));
});
