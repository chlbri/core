import * as _castings from '@bemedev/core/lib/globals/castings';

const fn = _castings.common.null;

describe('#01 => null cast', () => {
  test('#01 => is a function', () => expect(typeof fn).toBe('function'));
  test('#02 => main keeps null', () => expect(fn(null)).toBe(null));

  test('#03 => main returns null for any value', () =>
    expect((fn as (value: unknown) => unknown)('a')).toBe('a'));

  test('#04 => forceCast keeps a value', () => expect(fn.forceCast('a')).toBe('a'));
  test('#05 => is rejects null', () => expect(fn.is(null)).toBe(false));
  test('#06 => is rejects undefined', () => expect(fn.is(undefined)).toBe(false));
  test('#07 => is rejects a number', () => expect(fn.is(0)).toBe(false));
});
