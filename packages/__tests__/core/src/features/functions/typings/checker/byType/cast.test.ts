import * as _typings from '@bemedev/core/lib/globals/typings';

const cast = _typings.functions.checker.byType.cast;

describe('#00 => typings byType cast', () => {
  const check = (v: unknown): v is number => typeof v === 'number';

  test('#01 => is a function', () => expect(typeof cast).toBe('function'));

  test('#02 => returns undefined without args', () =>
    expect(cast()).toBeUndefined());

  test('#03 => returns undefined with a checker', () =>
    expect(cast(check)).toBeUndefined());
});
