import dynamic from '#core/features/functions/typings/dynamic';

describe('#00 => typings dynamic', () => {
  test('#01 => is a function', () => expect(typeof dynamic).toBe('function'));

  test('#02 => returns undefined with one argument', () =>
    expect(dynamic(1)).toBeUndefined());

  test('#03 => returns undefined with args', () =>
    expect(dynamic(1, 2)).toBeUndefined());
});
