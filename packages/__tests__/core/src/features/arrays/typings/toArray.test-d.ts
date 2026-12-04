import * as _typings from '@bemedev/core/lib/globals/typings';

const toArray = _typings.arrays.toArray;

describe('#01 => typings toArray', () => {
  test('#01 => wraps a string', () =>
    expectTypeOf(toArray('a')).toEqualTypeOf<ReadonlyArray<string> | string[]>());

  test('#02 => wraps a number', () =>
    expectTypeOf(toArray(1)).toEqualTypeOf<ReadonlyArray<number> | number[]>());

  test('#03 => wraps an unknown value', () =>
    expectTypeOf(toArray()).toEqualTypeOf<ReadonlyArray<unknown> | unknown[]>());
});
