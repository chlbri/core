import * as _typings from '@bemedev/core/lib/globals/typings';

const exclude = _typings.arrays.exclude;

describe('#01 => typings exclude', () => {
  test('#01 => removes a matching literal', () =>
    expectTypeOf(exclude([1, 2, 'a'], 1)).toEqualTypeOf<[2, 'a']>());

  test('#02 => removes several literals', () =>
    expectTypeOf(exclude([1, 2, 3], 1, 3)).toEqualTypeOf<[2]>());

  test('#03 => keeps everything without excludes', () =>
    expectTypeOf(exclude(['a', 'b'])).toEqualTypeOf<['a', 'b']>());
});
