import fn from '#core/features/common/typings/readonly/deep/not/all';
import not from '#core/features/common/typings/readonly/deep/not/index';
import is from '#core/features/common/typings/readonly/deep/not/is';

describe('#01 => typings readonly deep not all', () => {
  test('#01 => main removes nested readonly', () =>
    expectTypeOf(
      fn({ a: { b: 1 } } as { readonly a: { readonly b: number } }),
    ).toEqualTypeOf<{ a: { b: number } }>());

  test('#02 => is matches the standalone helper', () =>
    expectTypeOf(fn.is).toEqualTypeOf<typeof is>());

  test('#03 => main matches the standalone helper', () =>
    expectTypeOf(fn).toMatchTypeOf<typeof not>());
});
