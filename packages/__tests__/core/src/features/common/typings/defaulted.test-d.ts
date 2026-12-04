import * as _typings from '@bemedev/core/lib/globals/typings';

const fn = _typings.common.defaulted;

describe('#01 => typings defaulted', () => {
  test('#01 => plain base keeps its type', () =>
    expectTypeOf(fn('a' as string, 'b')).toEqualTypeOf<string>());

  test('#02 => number base keeps its type', () =>
    expectTypeOf(fn(1 as number, 2)).toEqualTypeOf<number>());

  test('#03 => nullable base yields the fallback type', () =>
    expectTypeOf(fn(undefined as string | undefined, 'x')).toEqualTypeOf<string>());

  test('#04 => null base yields the fallback type', () =>
    expectTypeOf(fn(null as null, 'x')).toEqualTypeOf<string>());

  test('#05 => explicit generics yield the fallback', () =>
    expectTypeOf(fn<string | undefined, 'x'>(undefined, 'x')).toEqualTypeOf<'x'>());
});
