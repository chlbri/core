import castings from '@bemedev/core/lib/features/functions/castings/index';

describe('#00 => castings', () => {
  const fn = () => 1;
  const guard = castings.is.strict(() => true);

  test('#01 => is a function', () => expect(typeof castings).toBe('function'));
  test('#02 => returns the same function', () => expect(castings(fn)).toBe(fn));
  test('#03 => exposes is', () => expect(typeof castings.is).toBe('function'));
  test('#04 => is accepts functions', () => expect(castings.is(fn)).toBe(true));
  test('#05 => is rejects values', () => expect(castings.is(1)).toBe(false));

  test('#06 => is.strict is a function', () =>
    expect(typeof castings.is.strict).toBe('function'));

  test('#07 => strict guard accepts a function', () => expect(guard(fn)).toBe(true));

  test('#08 => strict guard rejects a non-function', () =>
    expect(guard({})).toBe(false));

  test('#09 => forceCast returns the value', () =>
    expect(castings.forceCast(5)).toBe(5));

  test('#10 => dynamic returns its argument', () =>
    expect(castings.dynamic(fn)).toBe(fn));
});
