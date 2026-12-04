import * as _typings from '@bemedev/core/lib/globals/typings';

const typings = _typings.functions;

describe('#00 => typings', () => {
  const fn = () => 1;

  test('#01 => is a function', () => expect(typeof typings).toBe('function'));

  test('#02 => returns undefined without args', () =>
    expect(typings()).toBeUndefined());

  test('#03 => returns undefined with a function', () =>
    expect(typings(fn)).toBeUndefined());

  test('#04 => forceCast returns undefined', () =>
    expect(typings.forceCast(5)).toBeUndefined());

  test('#05 => dynamic returns undefined', () =>
    expect(typings.dynamic(fn)).toBeUndefined());

  test('#06 => is returns undefined', () => expect(typings.is(5)).toBeUndefined());
  test('#07 => type is undefined', () => expect(typings.type).toBeUndefined());
});
