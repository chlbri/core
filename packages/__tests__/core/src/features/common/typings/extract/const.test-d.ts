import * as _typings from '@bemedev/core/lib/globals/typings';

const fn = _typings.common.extract.const;

describe('#01 => typings extract const', () => {
  test('#01 => keeps a literal', () =>
    expectTypeOf(fn('a' as 'a' | 'b', 'a')).toEqualTypeOf<'a'>());

  test('#02 => keeps a number literal', () =>
    expectTypeOf(fn(1 as 1 | 2, 1)).toEqualTypeOf<1>());

  test('#03 => no candidate yields never', () =>
    expectTypeOf(fn('a' as 'a' | 'b')).toEqualTypeOf<never>());

  test('#04 => keeps a boolean literal', () =>
    expectTypeOf(fn(true as boolean, true)).toEqualTypeOf<true>());
});
