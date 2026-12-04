import * as _typings from '@bemedev/core/lib/globals/typings';

const freeze = _typings.objects.freeze;

describe('#01 => typings freeze aggregate', () => {
  describe('#01 => callable', () => {
    test('#01 => makes properties readonly', () =>
      expectTypeOf(freeze({ a: 1 })).toEqualTypeOf<{ readonly a: number }>());

    test('#02 => keeps literals readonly', () =>
      expectTypeOf(freeze<{ a: 1 }>({ a: 1 })).toEqualTypeOf<{ readonly a: 1 }>());
  });

  describe('#02 => members', () => {
    test('#01 => dynamic keeps a readonly type', () =>
      expectTypeOf(freeze.dynamic<{ readonly a: 1 }>({ a: 1 })).toEqualTypeOf<{
        readonly a: 1;
      }>());

    test('#02 => forceCast yields a readonly object', () =>
      expectTypeOf(freeze.forceCast<{ a: 1 }>()).toEqualTypeOf<{ readonly a: 1 }>());

    test('#03 => is yields true', () =>
      expectTypeOf(freeze.is({ a: 1 })).toEqualTypeOf<true>());

    test('#04 => not removes readonly', () =>
      expectTypeOf(freeze.not<{ readonly a: 1 }>({ a: 1 })).toEqualTypeOf<{
        a: 1;
      }>());

    test('#05 => deep makes nested properties readonly', () =>
      expectTypeOf(freeze.deep({ a: { b: 1 } })).toEqualTypeOf<{
        readonly a: { readonly b: number };
      }>());

    test('#06 => deep not removes nested readonly', () =>
      expectTypeOf(
        freeze.deep.not<{ readonly a: { readonly b: 1 } }>({ a: { b: 1 } }),
      ).toEqualTypeOf<{ a: { b: 1 } }>());
  });
});
