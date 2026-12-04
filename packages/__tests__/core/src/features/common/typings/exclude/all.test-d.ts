import fn from '#core/features/common/typings/exclude/all';
import const_ from '#core/features/common/typings/exclude/const';

describe('#01 => typings exclude all', () => {
  test('#01 => main removes a matched type', () =>
    expectTypeOf(fn('a' as string | number, 'a')).toEqualTypeOf<number>());

  test('#02 => const matches the standalone helper', () =>
    expectTypeOf(fn.const).toEqualTypeOf<typeof const_>());

  test('#03 => const removes a literal', () =>
    expectTypeOf(fn.const('a' as 'a' | 'b', 'a')).toEqualTypeOf<'b'>());
});
