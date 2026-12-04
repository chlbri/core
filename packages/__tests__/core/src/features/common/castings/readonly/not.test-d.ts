import * as _castings from '@bemedev/core/lib/globals/castings';

const fn = _castings.common.readonly.not;

describe('#01 => readonly not', () => {
  test('#01 => removes readonly at the top level', () =>
    expectTypeOf(fn({ a: 1 } as { readonly a: number })).toEqualTypeOf<{
      a: number;
    }>());

  test('#02 => keeps nested readonly', () =>
    expectTypeOf(
      fn({ a: { b: 1 } } as { readonly a: { readonly b: number } }),
    ).toEqualTypeOf<{ a: { readonly b: number } }>());
});
