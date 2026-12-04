import * as _castings from '@bemedev/core/lib/globals/castings';

const checkerCast = _castings.functions.checker;

describe('#00 => checker cast', () => {
  const check = (v: unknown): v is number => typeof v === 'number';

  test('#01 => is a function', () => expect(typeof checkerCast).toBe('function'));

  test('#02 => returns the same checker', () =>
    expect(checkerCast(check)).toBe(check));

  test('#03 => forceCast returns the value', () =>
    expect(checkerCast.forceCast(5)).toBe(5));

  test('#04 => dynamic returns its argument', () =>
    expect(checkerCast.dynamic(check)).toBe(check));
});
