import * as _typings from '@bemedev/core/lib/globals/typings';

const low = _typings.arrays.low;

describe('#01 => typings low', () => {
  test('#01 => numbers become a number array', () =>
    expectTypeOf(low(1, 2, 3)).toEqualTypeOf<number[]>());

  test('#02 => strings become a string array', () =>
    expectTypeOf(low('a', 'b')).toEqualTypeOf<string[]>());

  test('#03 => a single boolean becomes a boolean array', () =>
    expectTypeOf(low(true)).toEqualTypeOf<boolean[]>());
});
