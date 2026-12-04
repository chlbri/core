import * as _castings from '@bemedev/core/lib/globals/castings';

const fn = _castings.common.is;

describe('#01 => is all', () => {
  test('#01 => exposes defined', () => expect(typeof fn.defined).toBe('function'));
  test('#02 => defined accepts a value', () => expect(fn.defined(1)).toBe(true));

  test('#03 => notDefined accepts null', () =>
    expect(fn.notDefined(null)).toBe(false));

  test('#04 => notNull accepts undefined', () =>
    expect(fn.notNull(undefined)).toBe(true));

  test('#05 => notNullish rejects null', () =>
    expect(fn.notNullish(null)).toBe(false));

  test('#06 => nullish accepts undefined', () =>
    expect(fn.nullish(undefined)).toBe(true));

  test('#07 => notUndefined rejects undefined', () =>
    expect(fn.notUndefined(undefined)).toBe(false));

  test('#08 => null accepts null', () => expect(fn.null(null)).toBe(true));

  test('#09 => undefined accepts undefined', () =>
    expect(fn.undefined(undefined)).toBe(true));

  test('#10 => symbol accepts a symbol', () =>
    expect(fn.symbol(Symbol('a'))).toBe(true));
});
