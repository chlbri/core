import * as _typings from '@bemedev/core/lib/globals/typings';

const checker = _typings.functions.checker;

describe('#00 => typings checker', () => {
  const check = (v: unknown): v is number => typeof v === 'number';

  test('#01 => is a function', () => expect(typeof checker).toBe('function'));

  test('#02 => returns undefined without args', () =>
    expect(checker()).toBeUndefined());

  test('#03 => returns undefined with a checker', () =>
    expect(checker(check)).toBeUndefined());

  test('#04 => forceCast returns undefined', () =>
    expect(checker.forceCast(5)).toBeUndefined());

  test('#05 => dynamic returns undefined', () =>
    expect(checker.dynamic(check)).toBeUndefined());

  test('#06 => is returns undefined', () => expect(checker.is(5)).toBeUndefined());
  test('#07 => type is undefined', () => expect(checker.type).toBeUndefined());
});
