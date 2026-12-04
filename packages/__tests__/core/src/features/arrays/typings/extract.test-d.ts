import * as _typings from '@bemedev/core/lib/globals/typings';

const extract = _typings.arrays.extract;

describe('#01 => typings extract', () => {
  test('#01 => keeps a matching literal', () =>
    expectTypeOf(extract([1, 2, 'a'], 1)).toEqualTypeOf<[1]>());

  test('#02 => keeps several literals', () =>
    expectTypeOf(extract([1, 2, 3], 1, 3)).toEqualTypeOf<[1, 3]>());

  test('#03 => keeps nothing without extractors', () =>
    expectTypeOf(extract(['a', 'b'])).toEqualTypeOf<[]>());
});
