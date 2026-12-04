import * as _typings from '@bemedev/core/lib/globals/typings';

const byType = _typings.functions.checker.byType;

describe('#00 => typings byType', () => {
  const check = (v: unknown): v is number => typeof v === 'number';

  test('#01 => is a function', () => expect(typeof byType).toBe('function'));

  test('#02 => returns undefined without args', () =>
    expect(byType()).toBeUndefined());

  test('#03 => returns undefined with a checker', () =>
    expect(byType(check)).toBeUndefined());
});
