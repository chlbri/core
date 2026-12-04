import forceCast from '#core/features/functions/typings/forceCast';

describe('#00 => typings forceCast', () => {
  test('#01 => is a function', () => expect(typeof forceCast).toBe('function'));

  test('#02 => returns undefined without args', () =>
    expect(forceCast()).toBeUndefined());

  test('#03 => returns undefined with a value', () =>
    expect(forceCast(5)).toBeUndefined());
});
