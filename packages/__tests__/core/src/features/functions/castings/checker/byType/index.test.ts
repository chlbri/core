import * as _castings from '@bemedev/core/lib/globals/castings';

const byType = _castings.functions.checker.byType;

describe('#00 => byType', () => {
  const check = (v: unknown): v is number => typeof v === 'number';

  test('#01 => is a function', () => expect(typeof byType).toBe('function'));
  test('#02 => returns the same checker', () => expect(byType(check)).toBe(check));

  test('#03 => returns a function', () =>
    expect(typeof byType(check)).toBe('function'));
});
