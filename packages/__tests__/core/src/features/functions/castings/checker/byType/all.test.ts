import * as _castings from '@bemedev/core/lib/globals/castings';

const byType = _castings.functions.checker.byType;

describe('#00 => byType all', () => {
  const check = (v: unknown): v is number => typeof v === 'number';

  test('#01 => is a function', () => expect(typeof byType).toBe('function'));
  test('#02 => returns the same checker', () => expect(byType(check)).toBe(check));
  test('#03 => exposes cast', () => expect(typeof byType.cast).toBe('function'));

  test('#04 => cast returns the same checker', () =>
    expect(byType.cast<number>(check)).toBe(check));
});
