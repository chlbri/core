import * as _typings from '@bemedev/core/lib/globals/typings';

const fn = _typings.common.readonly.deep;

describe('#01 => typings readonly deep', () => {
  test('#01 => makes nested properties readonly', () =>
    expectTypeOf(fn({ a: { b: 1 } })).toEqualTypeOf<{
      readonly a: { readonly b: number };
    }>());

  test('#02 => keeps a function property', () =>
    expectTypeOf(fn({ f: () => 1 })).toEqualTypeOf<{ readonly f: () => 1 }>());

  test('#03 => keeps arrays readonly', () =>
    expectTypeOf(fn({ a: [1, 2] })).toEqualTypeOf<{
      readonly a: readonly number[];
    }>());
});
