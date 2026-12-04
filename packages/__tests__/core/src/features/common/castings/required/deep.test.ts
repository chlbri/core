import * as _castings from '@bemedev/core/lib/globals/castings';

const fn = _castings.common.required.deep;

describe('#01 => required deep', () => {
  test('#01 => is a function', () => expect(typeof fn).toBe('function'));

  test('#02 => keeps the object reference', () => {
    const value = { a: 1 };
    expect(fn(value)).toBe(value);
  });

  test('#03 => keeps a nested reference', () => {
    const value = { a: { b: 1 } };
    expect(fn(value).a).toBe(value.a);
  });

  test('#04 => keeps undefined', () => expect(fn(undefined)).toBeUndefined());
});
