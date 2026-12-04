import * as _castings from '@bemedev/core/lib/globals/castings';

const fn = _castings.common.defaulted.typings;

describe('#01 => defaulted typings', () => {
  test('#01 => undefined base yields the fallback', () =>
    expectTypeOf(fn(undefined as string | undefined, 'x')).toEqualTypeOf<'x'>());

  test('#02 => null base yields the fallback', () =>
    expectTypeOf(fn(null as string | null, 'x')).toEqualTypeOf<'x'>());

  test('#03 => plain base yields the fallback', () =>
    expectTypeOf(fn('a' as string, 'b')).toEqualTypeOf<'b'>());

  test('#04 => number base yields the fallback', () =>
    expectTypeOf(fn(1 as number, 2)).toEqualTypeOf<2>());

  test('#05 => explicit generics yield the fallback', () =>
    expectTypeOf(fn<string | undefined, 'x'>(undefined, 'x')).toEqualTypeOf<'x'>());
});
