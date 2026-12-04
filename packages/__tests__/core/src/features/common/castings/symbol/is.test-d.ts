import * as _castings from '@bemedev/core/lib/globals/castings';

const fn = _castings.common.symbol.is;

describe('#01 => symbol is guard', () => {
  test('#01 => is a symbol guard', () =>
    expectTypeOf(fn).toEqualTypeOf<(value?: unknown) => value is symbol>());

  test('#02 => returns a boolean', () =>
    expectTypeOf(fn(Symbol('a'))).toEqualTypeOf<boolean>());
});
