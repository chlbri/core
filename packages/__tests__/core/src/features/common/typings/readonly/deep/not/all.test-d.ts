import * as _typings from '@bemedev/core/lib/globals/typings';

const fn = _typings.common.readonly.deep.not;
const not = _typings.common.readonly.deep.not;
const is = _typings.common.readonly.deep.not.is;

describe('#01 => typings readonly deep not all', () => {
  test('#01 => main removes nested readonly', () =>
    expectTypeOf(
      fn({ a: { b: 1 } } as { readonly a: { readonly b: number } }),
    ).toEqualTypeOf<{ a: { b: number } }>());

  test('#02 => is matches the standalone helper', () =>
    expectTypeOf(fn.is).toEqualTypeOf<typeof is>());

  test('#03 => main matches the standalone helper', () =>
    expectTypeOf(fn).toMatchTypeOf<typeof not>());
});
