import * as _castings from '@bemedev/core/lib/globals/castings';

const castings = _castings.functions;

describe('#00 => castings', () => {
  const fn = () => 1;
  const guard = castings.is.strict(() => true);
  const check = (v: unknown): v is number => typeof v === 'number';

  test('#01 => is a function', () => expect(typeof castings).toBe('function'));
  test('#02 => returns the same function', () => expect(castings(fn)).toBe(fn));
  test('#03 => exposes is', () => expect(typeof castings.is).toBe('function'));
  test('#04 => is accepts functions', () => expect(castings.is(fn)).toBe(true));
  test('#05 => is rejects values', () => expect(castings.is(1)).toBe(false));
  test('#06 => strict guard accepts a function', () => expect(guard(fn)).toBe(true));

  test('#07 => strict guard rejects a non-function', () =>
    expect(guard({})).toBe(false));

  test('#08 => forceCast returns the value', () =>
    expect(castings.forceCast<[], number>(5)).toBe(5));

  test('#09 => dynamic returns identity', () =>
    expect(castings.dynamic(1)(fn)).toBe(fn));

  test('#10 => exposes checker', () =>
    expect(typeof castings.checker).toBe('function'));

  test('#11 => checker returns its argument', () =>
    expect(castings.checker(check)).toBe(check));
});
