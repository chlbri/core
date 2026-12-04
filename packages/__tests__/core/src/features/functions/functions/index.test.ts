import * as functions from '#core/features/functions/functions/index';

describe('#00 => functions barrel', () => {
  test('#01 => exports deepClone', () =>
    expect(typeof functions.deepClone).toBe('function'));

  test('#02 => exports identify', () =>
    expect(typeof functions.identify).toBe('function'));

  test('#03 => exports identity', () =>
    expect(typeof functions.identity).toBe('function'));

  test('#04 => exports partialCall', () =>
    expect(typeof functions.partialCall).toBe('function'));

  test('#05 => exports partialCallO', () =>
    expect(typeof functions.partialCallO).toBe('function'));

  test('#06 => exports refunction', () =>
    expect(typeof functions.refunction).toBe('function'));

  test('#07 => exports switchValue', () =>
    expect(typeof functions.switchValue).toBe('function'));

  test('#08 => exports switchV', () =>
    expect(typeof functions.switchV).toBe('function'));
});
