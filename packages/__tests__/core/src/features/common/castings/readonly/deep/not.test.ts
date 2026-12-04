import fn from '#core/features/common/castings/readonly/deep/not';

describe('#01 => readonly deep not', () => {
  test('#01 => is a function', () => expect(typeof fn).toBe('function'));

  test('#02 => keeps the reference', () => {
    const value = { a: { b: 1 } } as const;
    expect(fn(value)).toBe(value);
  });

  test('#03 => keeps a nested reference', () => {
    const value = { a: { b: 1 } } as const;
    expect(fn(value).a).toBe(value.a);
  });
});
