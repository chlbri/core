import * as _typings from '@bemedev/core/lib/globals/typings';

const not = _typings.objects.readonly.deep.not;

describe('#01 => typings readonly deep not aggregate', () => {
  describe('#01 => callable', () => {
    test('#01 => removes nested readonly', () =>
      expectTypeOf(
        not<{ readonly a: 1; readonly n: { readonly b: 2 } }>({ a: 1, n: { b: 2 } }),
      ).toEqualTypeOf<{ a: 1; n: { b: 2 } }>());

    test('#02 => keeps a mutable object', () =>
      expectTypeOf(not({ a: 1 })).toEqualTypeOf<{ a: 1 }>());
  });

  describe('#02 => is', () => {
    test('#01 => yields true for a mutable object', () =>
      expectTypeOf(not.is({ a: 1 })).toEqualTypeOf<true>());

    test('#02 => yields true for a nested mutable object', () =>
      expectTypeOf(not.is({ a: { b: 1 } })).toEqualTypeOf<true>());
  });
});
