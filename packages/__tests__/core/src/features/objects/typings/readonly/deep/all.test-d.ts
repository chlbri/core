import * as _typings from '@bemedev/core/lib/globals/typings';

const deep = _typings.objects.readonly.deep;

describe('#01 => typings readonly deep aggregate', () => {
  describe('#01 => callable', () => {
    test('#01 => makes nested properties readonly', () =>
      expectTypeOf(deep({ a: 1, n: { b: 2 } })).toEqualTypeOf<{
        readonly a: number;
        readonly n: { readonly b: number };
      }>());

    test('#02 => keeps literals readonly', () =>
      expectTypeOf(deep<{ a: 1 }>({ a: 1 })).toEqualTypeOf<{ readonly a: 1 }>());
  });

  describe('#02 => not', () => {
    test('#01 => removes nested readonly', () =>
      expectTypeOf(
        deep.not<{ readonly a: 1; readonly n: { readonly b: 2 } }>({
          a: 1,
          n: { b: 2 },
        }),
      ).toEqualTypeOf<{ a: 1; n: { b: 2 } }>());

    test('#02 => keeps a mutable object', () =>
      expectTypeOf(deep.not({ a: 1 })).toEqualTypeOf<{ a: 1 }>());
  });

  describe('#03 => is', () => {
    test('#01 => yields true for an object', () =>
      expectTypeOf(deep.is({ a: 1 })).toEqualTypeOf<true>());

    test('#02 => yields true for a nested object', () =>
      expectTypeOf(deep.is({ a: { b: 1 } })).toEqualTypeOf<true>());
  });
});
