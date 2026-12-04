import * as _typings from '@bemedev/core/lib/globals/typings';

const fn = _typings.numbers;

describe('#01 => number typing', () => {
  test('#00 => is a function', () => expect(typeof fn).toBe('function'));
  test('#01 => main call returns undefined', () => expect(fn(1)).toBeUndefined());

  test('#02 => forceCast returns undefined', () => {
    expect(fn.forceCast('a')).toBeUndefined();
  });

  test('#03 => dynamic returns undefined', () => {
    expect(fn.dynamic(1)).toBeUndefined();
  });

  test('#04 => is returns undefined', () => {
    expect(fn.is(1)).toBeUndefined();
  });

  test('#05 => type is undefined', () => {
    expect(fn.type).toBeUndefined();
  });
});
