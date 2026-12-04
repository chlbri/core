import * as _castings from '@bemedev/core/lib/globals/castings';

const forceCast = _castings.functions.checker.forceCast;

describe('#00 => checker forceCast', () => {
  const check = (v: unknown): v is number => typeof v === 'number';
  const loose = () => true;

  test('#01 => is a function', () => expect(typeof forceCast).toBe('function'));

  test('#02 => returns the same guard', () =>
    expect(forceCast<number>(check)).toBe(check));

  test('#03 => returns the same predicate', () =>
    expect(forceCast<number>(loose)).toBe(loose));
});
