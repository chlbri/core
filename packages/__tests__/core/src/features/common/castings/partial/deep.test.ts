import fn from '#core/features/common/castings/partial/deep';

describe('#01 => partial deep', () => {
  test('#01 => is a function', () => expect(typeof fn).toBe('function'));

  test('#02 => keeps the object', () =>
    expect(fn({ a: { b: 1 } })).toEqual({ a: { b: 1 } }));

  test('#03 => keeps the reference', () => {
    const value = { a: { b: 1 } };
    expect(fn(value)).toBe(value);
  });

  test('#04 => returns undefined without a value', () =>
    expect(fn(undefined)).toBeUndefined());
});
