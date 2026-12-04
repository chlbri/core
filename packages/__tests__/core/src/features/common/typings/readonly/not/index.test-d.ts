import * as _typings from '@bemedev/core/lib/globals/typings';

const fn = _typings.common.readonly.not;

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
