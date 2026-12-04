import * as _typings from '@bemedev/core/lib/globals/typings';

const fn = _typings.common.union;

describe('#01 => typings union', () => {
  test('#01 => unions string literals', () =>
    expectTypeOf(fn('a', 'b')).toEqualTypeOf<'a' | 'b'>());

  test('#02 => unions number literals', () =>
    expectTypeOf(fn(1, 2)).toEqualTypeOf<1 | 2>());

  test('#03 => merges mixed literals', () =>
    expectTypeOf(fn('a', 1)).toEqualTypeOf<'a' | 1>());

  test('#04 => no values yield never', () =>
    expectTypeOf(fn()).toEqualTypeOf<never>());
});
