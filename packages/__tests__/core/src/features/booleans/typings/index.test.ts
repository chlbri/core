import _index from '#core/features/booleans/typings/index';

describe('#01 => index', () => {
  test('#01 => is a function', () => expect(typeof _index).toBe('function'));
  test('#02 => true returns undefined', () => expect(_index(true)).toBeUndefined());

  test('#03 => false returns undefined', () =>
    expect(_index(false)).toBeUndefined());
});
