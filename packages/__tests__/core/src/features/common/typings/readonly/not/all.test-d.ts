import fn from '#core/features/common/typings/readonly/not/all';
import not from '#core/features/common/typings/readonly/not/index';
import is from '#core/features/common/typings/readonly/not/is';

describe('#01 => typings readonly not all', () => {
  test('#01 => main removes readonly', () =>
    expectTypeOf(fn({ a: 1 } as { readonly a: number })).toEqualTypeOf<{
      a: number;
    }>());

  test('#02 => is matches the standalone helper', () =>
    expectTypeOf(fn.is).toEqualTypeOf<typeof is>());

  test('#03 => main matches the standalone helper', () =>
    expectTypeOf(fn).toMatchTypeOf<typeof not>());
});
