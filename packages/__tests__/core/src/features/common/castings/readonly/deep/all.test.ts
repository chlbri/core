import fn from '#core/features/common/castings/readonly/deep/all';
import deep from '#core/features/common/castings/readonly/deep/index';
import not from '#core/features/common/castings/readonly/deep/not';

describe('#01 => readonly deep all', () => {
  test('#01 => is the index helper', () => expect(fn).toBe(deep));
  test('#02 => exposes not', () => expect(fn.not).toBe(not));

  test('#03 => keeps the reference', () => {
    const value = { a: { b: 1 } };
    expect(fn(value)).toBe(value);
  });

  test('#04 => not keeps the reference', () => {
    const value = { a: { b: 1 } } as const;
    expect(fn.not(value)).toBe(value);
  });
});
