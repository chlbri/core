import fn from '#core/features/numbers/typings/bigint';

describe('#01 => bigint typing', () => {
  test('#00 => is a function', () => expect(typeof fn).toBe('function'));
  test('#01 => main call returns undefined', () => expect(fn(1n)).toBeUndefined());

  test('#02 => is returns undefined', () => {
    expect(fn.is(1n)).toBeUndefined();
  });
});
