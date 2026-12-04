import * as _typings from '@bemedev/core/lib/globals/typings';

const fn = _typings.common.exclude;

describe('#01 => typings exclude', () => {
  test('#01 => removes a matched type', () =>
    expectTypeOf(fn('a' as string | number, 'a')).toEqualTypeOf<number>());

  test('#02 => widened candidate removes literals', () =>
    expectTypeOf(fn('a' as 'a' | 'b', 'a')).toEqualTypeOf<never>());

  test('#03 => no candidate keeps the type', () =>
    expectTypeOf(fn('a' as string | number)).toEqualTypeOf<string | number>());

  test('#04 => widened number candidate removes literals', () =>
    expectTypeOf(fn(1 as 1 | 2, 1)).toEqualTypeOf<never>());
});
