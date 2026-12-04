import * as _typings from '@bemedev/core/lib/globals/typings';

const _false = _typings.booleans.false;

describe('#01 => false', () => {
  test('#01 => is a function', () => expect(typeof _false).toBe('function'));
  test('#02 => main returns undefined', () => expect(_false()).toBeUndefined());

  test('#03 => main with false returns undefined', () =>
    expect(_false(false)).toBeUndefined());

  test('#04 => type is undefined', () => expect(_false.type).toBeUndefined());

  test('#05 => forceCast returns undefined', () =>
    expect(_false.forceCast(0)).toBeUndefined());

  test('#06 => dynamic returns undefined', () =>
    expect(_false.dynamic(false)).toBeUndefined());

  test('#07 => is returns undefined', () =>
    expect(_false.is(false)).toBeUndefined());
});
