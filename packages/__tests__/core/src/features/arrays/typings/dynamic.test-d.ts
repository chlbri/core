import * as _typings from '@bemedev/core/lib/globals/typings';

const dynamic = _typings.arrays.dynamic;

describe('#01 => typings dynamic', () => {
  test('#01 => keeps a tuple type', () =>
    expectTypeOf(dynamic<[1, 2]>([1, 2])).toEqualTypeOf<[1, 2]>());

  test('#02 => keeps an array type', () =>
    expectTypeOf(dynamic<string[]>(['a'])).toEqualTypeOf<string[]>());

  test('#03 => rejects a readonly tuple', () =>
    expectTypeOf<readonly [1, 2]>().not.toMatchTypeOf<
      Parameters<typeof dynamic>[0]
    >());
});
