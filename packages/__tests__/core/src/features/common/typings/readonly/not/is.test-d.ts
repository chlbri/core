import * as _typings from '@bemedev/core/lib/globals/typings';

const fn = _typings.common.readonly.not.is;

describe('#01 => typings readonly not is', () => {
  test('#01 => true for a mutable object', () =>
    expectTypeOf(fn({ a: 1 })).toEqualTypeOf<true>());

  test('#02 => true for a readonly object', () =>
    expectTypeOf(fn({} as { readonly a: 1 })).toEqualTypeOf<true>());

  test('#03 => true for a nested readonly object', () =>
    expectTypeOf(
      fn({ a: { b: 1 } } as { readonly a: { readonly b: number } }),
    ).toEqualTypeOf<true>());
});
