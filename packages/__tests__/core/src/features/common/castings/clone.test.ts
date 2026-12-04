import * as _castings from '@bemedev/core/lib/globals/castings';

const fn = _castings.common.clone;

describe('#01 => clone cast', () => {
  test('#01 => is a function', () => expect(typeof fn).toBe('function'));

  test('#02 => returns an equal object', () =>
    expect(fn({ a: 1 })).toEqual({ a: 1 }));

  test('#03 => returns a new object', () => expect(fn({ a: 1 })).not.toBe({ a: 1 }));

  test('#04 => clones nested objects', () => {
    const value = { a: { b: 1 } };
    expect(fn(value).a).not.toBe(value.a);
  });

  test('#05 => clones arrays', () => {
    const value = { a: [1, 2] };
    expect(fn(value).a).not.toBe(value.a);
  });

  test('#06 => keeps primitives', () => expect(fn(1)).toBe(1));

  test('#07 => clones an array input', () => {
    const value = [1, [2]];
    expect(fn(value)).not.toBe(value);
  });
});
