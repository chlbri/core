import fn from '#core/features/common/castings/readonly/deep/index';

describe('#01 => readonly deep', () => {
  test('#01 => makes nested properties readonly', () =>
    expectTypeOf(fn({ a: { b: 1 } })).toEqualTypeOf<{
      readonly a: { readonly b: number };
    }>());

  test('#02 => keeps a function property', () =>
    expectTypeOf(fn({ f: () => 1 })).toEqualTypeOf<{ readonly f: () => 1 }>());
});
