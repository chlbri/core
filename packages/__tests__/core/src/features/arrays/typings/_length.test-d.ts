import * as _typings from '@bemedev/core/lib/globals/typings';

const length = _typings.arrays._length;

describe('#01 => typings _length', () => {
  test('#01 => length of a three-element tuple', () =>
    expectTypeOf(length([1, 2, 3])).toEqualTypeOf<3>());

  test('#02 => length of an empty tuple', () =>
    expectTypeOf(length([])).toEqualTypeOf<0>());

  test('#03 => length of a two-element tuple', () =>
    expectTypeOf(length(['a', 'b'])).toEqualTypeOf<2>());
});
