import not from '#core/features/objects/castings/freeze/deep/not';
import readonlyDeepNot from '#core/features/objects/castings/readonly/deep/not';

describe('#01 => freeze deep not alias', () => {
  test('#01 => matches the readonly deep not', () =>
    expect(not).toBe(readonlyDeepNot));

  test('#02 => returns the same reference', () => {
    const object = { a: 1 };
    expect(not(object)).toBe(object);
  });
});
