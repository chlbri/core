import * as _castings from '@bemedev/core/lib/globals/castings';

const checker = _castings.functions.checker;

describe('#00 => checker all', () => {
  const check = (v: unknown): v is number => typeof v === 'number';

  test('#01 => is a function', () => expect(typeof checker).toBe('function'));
  test('#02 => returns the same checker', () => expect(checker(check)).toBe(check));

  test('#03 => exposes forceCast', () =>
    expect(typeof checker.forceCast).toBe('function'));

  test('#04 => forceCast returns the same checker', () =>
    expect(checker.forceCast<number>(check)).toBe(check));

  test('#05 => exposes byType', () =>
    expect(typeof checker.byType).toBe('function'));

  test('#06 => byType returns the same checker', () =>
    expect(checker.byType(check)).toBe(check));

  test('#07 => exposes is', () => expect(typeof checker.is).toBe('function'));
  test('#08 => is accepts a checker', () => expect(checker.is(check)).toBe(true));
});
