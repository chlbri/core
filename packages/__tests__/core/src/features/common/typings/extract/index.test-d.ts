import * as _typings from '@bemedev/core/lib/globals/typings';

const fn = _typings.common.extract;

describe('#01 => typings extract', () => {
  test('#01 => keeps a matched type', () =>
    expectTypeOf(fn('a' as string | number, 'a')).toEqualTypeOf<string>());

  test('#02 => keeps every matched type', () =>
    expectTypeOf(fn('a' as string | number, 'a', 1)).toEqualTypeOf<
      string | number
    >());

  test('#03 => no candidate yields never', () =>
    expectTypeOf(fn('a' as string | number)).toEqualTypeOf<never>());
});
