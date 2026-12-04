import fn from '#core/features/common/castings/readonly/deep/index';

describe('#01 => readonly deep', () => {
  test('#01 => is a function', () => expect(typeof fn).toBe('function'));

  test('#02 => keeps the reference', () => {
    const value = { a: { b: 1 } };
    expect(fn(value)).toBe(value);
  });

  test('#03 => keeps a nested reference', () => {
    const value = { a: { b: 1 } };
    expect(fn(value).a).toBe(value.a);
  });
});
