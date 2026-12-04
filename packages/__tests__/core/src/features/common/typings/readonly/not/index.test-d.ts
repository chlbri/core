import fn from '#core/features/common/typings/readonly/not/index';

describe('#01 => typings readonly not', () => {
  test('#01 => removes readonly at the top level', () =>
    expectTypeOf(fn({ a: 1 } as { readonly a: number })).toEqualTypeOf<{
      a: number;
    }>());

  test('#02 => keeps nested readonly', () =>
    expectTypeOf(
      fn({ a: { b: 1 } } as { readonly a: { readonly b: number } }),
    ).toEqualTypeOf<{ a: { readonly b: number } }>());

  test('#03 => keeps a mutable object', () =>
    expectTypeOf(fn({ a: 1 })).toEqualTypeOf<{ a: number }>());
});
