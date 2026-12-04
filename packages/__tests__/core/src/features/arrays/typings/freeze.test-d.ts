import * as _typings from '@bemedev/core/lib/globals/typings';

const freeze = _typings.arrays.freeze;

describe('#01 => typings freeze', () => {
  test('#01 => makes a tuple readonly', () =>
    expectTypeOf(freeze(1, 2, 3)).toEqualTypeOf<readonly [1, 2, 3]>());

  test('#02 => makes a two-element tuple readonly', () =>
    expectTypeOf(freeze('a', 'b')).toEqualTypeOf<readonly ['a', 'b']>());

  test('#03 => makes an empty tuple readonly', () =>
    expectTypeOf(freeze()).toEqualTypeOf<readonly []>());
});
