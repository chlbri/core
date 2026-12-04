import * as _typings from '@bemedev/core/lib/globals/typings';

const typings = _typings.functions;

describe('#00 => typings all', () => {
  test('#01 => is a function', () => expect(typeof typings).toBe('function'));
  test('#02 => returns undefined', () => expect(typings()).toBeUndefined());

  test('#03 => dynamic returns undefined', () =>
    expect(typings.dynamic(1, 2)).toBeUndefined());

  test('#04 => forceCast returns undefined', () =>
    expect(typings.forceCast(5)).toBeUndefined());

  test('#05 => exposes checker', () =>
    expect(typeof typings.checker).toBe('function'));

  test('#06 => checker returns undefined', () =>
    expect(typings.checker()).toBeUndefined());

  test('#07 => is returns undefined', () => expect(typings.is(5)).toBeUndefined());
  test('#08 => type is undefined', () => expect(typings.type).toBeUndefined());
});
