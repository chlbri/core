import * as _typings from '@bemedev/core/lib/globals/typings';

const checker = _typings.functions.checker;

describe('#00 => typings checker all', () => {
  const check = (v: unknown): v is number => typeof v === 'number';

  test('#01 => is a function', () => expect(typeof checker).toBe('function'));
  test('#02 => returns undefined', () => expect(checker()).toBeUndefined());

  test('#03 => exposes byType', () =>
    expect(typeof checker.byType).toBe('function'));

  test('#04 => byType returns undefined', () =>
    expect(checker.byType(check)).toBeUndefined());

  test('#05 => byType.cast returns undefined', () =>
    expect(checker.byType.cast(check)).toBeUndefined());

  test('#06 => forceCast returns undefined', () =>
    expect(checker.forceCast(5)).toBeUndefined());

  test('#07 => is returns undefined', () => expect(checker.is(5)).toBeUndefined());
  test('#08 => type is undefined', () => expect(checker.type).toBeUndefined());
});
