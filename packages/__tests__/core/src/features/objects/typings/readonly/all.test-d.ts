import * as _typings from '@bemedev/core/lib/globals/typings';

const readonly = _typings.objects.readonly;

describe('#01 => typings readonly aggregate', () => {
  describe('#01 => callable', () => {
    test('#01 => makes properties readonly', () =>
      expectTypeOf(readonly({ a: 1 })).toEqualTypeOf<{ readonly a: number }>());

    test('#02 => keeps literals readonly', () =>
      expectTypeOf(readonly<{ a: 1 }>({ a: 1 })).toEqualTypeOf<{ readonly a: 1 }>());
  });

  describe('#02 => members', () => {
    test('#01 => forceCast yields a readonly object', () =>
      expectTypeOf(readonly.forceCast<{ a: 1 }>()).toEqualTypeOf<{
        readonly a: 1;
      }>());

    test('#02 => type yields the readonly object', () =>
      expectTypeOf(readonly.type).toEqualTypeOf<() => Readonly<object>>());

    test('#03 => is yields true', () =>
      expectTypeOf(readonly.is({ a: 1 })).toEqualTypeOf<true>());

    test('#04 => not removes readonly', () =>
      expectTypeOf(readonly.not<{ readonly a: 1 }>({ a: 1 })).toEqualTypeOf<{
        a: 1;
      }>());

    test('#05 => deep makes nested properties readonly', () =>
      expectTypeOf(readonly.deep({ a: { b: 1 } })).toEqualTypeOf<{
        readonly a: { readonly b: number };
      }>());

    test('#06 => deep not removes nested readonly', () =>
      expectTypeOf(
        readonly.deep.not<{ readonly a: { readonly b: 1 } }>({ a: { b: 1 } }),
      ).toEqualTypeOf<{ a: { b: 1 } }>());
  });
});
