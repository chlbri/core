import * as _typings from '@bemedev/core/lib/globals/typings';

const _true = _typings.booleans.true;

describe('#01 => true', () => {
  test('#01 => is a function', () => expect(typeof _true).toBe('function'));
  test('#02 => main returns undefined', () => expect(_true()).toBeUndefined());

  test('#03 => main with true returns undefined', () =>
    expect(_true(true)).toBeUndefined());

  test('#04 => type is undefined', () => expect(_true.type).toBeUndefined());

  test('#05 => forceCast returns undefined', () =>
    expect(_true.forceCast(0)).toBeUndefined());

  test('#06 => dynamic returns undefined', () =>
    expect(_true.dynamic(true)).toBeUndefined());

  test('#07 => is returns undefined', () => expect(_true.is(true)).toBeUndefined());
});
