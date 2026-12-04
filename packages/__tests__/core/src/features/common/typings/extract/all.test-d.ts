import * as _typings from '@bemedev/core/lib/globals/typings';

const fn = _typings.common.extract;
const const_ = _typings.common.extract.const;

describe('#01 => typings extract all', () => {
  test('#01 => main keeps a matched type', () =>
    expectTypeOf(fn('a' as string | number, 'a')).toEqualTypeOf<string>());

  test('#02 => const matches the standalone helper', () =>
    expectTypeOf(fn.const).toEqualTypeOf<typeof const_>());

  test('#03 => const keeps a literal', () =>
    expectTypeOf(fn.const('a' as 'a' | 'b', 'a')).toEqualTypeOf<'a'>());
});
