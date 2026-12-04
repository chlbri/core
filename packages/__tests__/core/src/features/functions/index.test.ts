import * as feature from '#core/features/functions/index';

describe('#00 => feature barrel', () => {
  test('#01 => exposes the functions namespace', () =>
    expect(typeof feature.functions).toBe('object'));

  test('#02 => exposes deepClone through functions', () =>
    expect(typeof feature.functions.deepClone).toBe('function'));

  test('#03 => exposes typings', () =>
    expect(typeof feature.typings).toBe('function'));

  test('#04 => exposes typings.checker', () =>
    expect(typeof feature.typings.checker).toBe('function'));
});
