import fn from '#core/features/common/castings/partial/index';

describe('#01 => partial cast', () => {
  test('#01 => is a function', () => expect(typeof fn).toBe('function'));
  test('#02 => keeps the object', () => expect(fn({ a: 1 })).toEqual({ a: 1 }));

  test('#03 => keeps the reference', () => {
    const value = { a: 1 };
    expect(fn(value)).toBe(value);
  });

  test('#04 => returns undefined without a value', () =>
    expect(fn(undefined)).toBeUndefined());
});
