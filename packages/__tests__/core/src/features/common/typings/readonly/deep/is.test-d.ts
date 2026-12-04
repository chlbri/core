import * as _typings from '@bemedev/core/lib/globals/typings';

const fn = _typings.common.readonly.deep.is;

describe('#01 => typings readonly deep is', () => {
  test('#01 => true for a mutable object', () =>
    expectTypeOf(fn({ a: { b: 1 } })).toEqualTypeOf<true>());

  test('#02 => true for a deeply readonly object', () =>
    expectTypeOf(
      fn({ a: { b: 1 } } as { readonly a: { readonly b: number } }),
    ).toEqualTypeOf<true>());

  test('#03 => true for a shallow readonly object', () =>
    expectTypeOf(
      fn({ a: { b: 1 } } as { readonly a: { b: number } }),
    ).toEqualTypeOf<true>());
});
