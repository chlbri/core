import * as _typings from '@bemedev/core/lib/globals/typings';

const fn = _typings.common.readonly.deep.not;

describe('#01 => typings readonly deep not', () => {
  test('#01 => removes nested readonly', () =>
    expectTypeOf(
      fn({ a: { b: 1 } } as { readonly a: { readonly b: number } }),
    ).toEqualTypeOf<{ a: { b: number } }>());

  test('#02 => keeps a mutable object', () =>
    expectTypeOf(fn({ a: { b: 1 } })).toEqualTypeOf<{ a: { b: number } }>());

  test('#03 => keeps a function property', () =>
    expectTypeOf(fn({ f: () => 1 } as { readonly f: () => number })).toEqualTypeOf<{
      f: () => number;
    }>());
});
