import * as _typings from '@bemedev/core/lib/globals/typings';

const fn = _typings.common.exclude.const;

describe('#01 => typings exclude const', () => {
  test('#01 => removes a literal', () =>
    expectTypeOf(fn('a' as 'a' | 'b', 'a')).toEqualTypeOf<'b'>());

  test('#02 => removes a number literal', () =>
    expectTypeOf(fn(1 as 1 | 2, 1)).toEqualTypeOf<2>());

  test('#03 => no candidate keeps the type', () =>
    expectTypeOf(fn('a' as 'a' | 'b')).toEqualTypeOf<'a' | 'b'>());
});
