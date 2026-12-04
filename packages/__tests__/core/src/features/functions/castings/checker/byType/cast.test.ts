import * as _castings from '@bemedev/core/lib/globals/castings';

const cast = _castings.functions.checker.byType.cast;

describe('#00 => byType cast', () => {
  const check = (v: unknown): v is number => typeof v === 'number';
  const loose = () => true;

  test('#01 => is a function', () => expect(typeof cast).toBe('function'));

  test('#02 => returns the same guard', () =>
    expect(cast<number>(check)).toBe(check));

  test('#03 => returns the same predicate', () =>
    expect(cast<number>(loose)).toBe(loose));
});
