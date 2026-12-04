import * as _typings from '@bemedev/core/lib/globals/typings';

const forceCast = _typings.arrays.forceCast;

describe('#01 => typings forceCast', () => {
  test('#01 => yields an unknown array', () =>
    expectTypeOf(forceCast()).toEqualTypeOf<unknown[]>());

  test('#02 => ignores the argument type', () =>
    expectTypeOf(forceCast(42)).toEqualTypeOf<unknown[]>());

  test('#03 => yields a mutable array', () =>
    expectTypeOf(forceCast('a')).toEqualTypeOf<Array<unknown>>());
});
