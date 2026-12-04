import not from '#core/features/objects/castings/freeze/not';
import readonlyNot from '#core/features/objects/castings/readonly/not';

describe('#01 => freeze not alias', () => {
  test('#01 => matches the readonly not', () => expect(not).toBe(readonlyNot));

  test('#02 => returns the same reference', () => {
    const object = { a: 1 };
    expect(not(object)).toBe(object);
  });
});
