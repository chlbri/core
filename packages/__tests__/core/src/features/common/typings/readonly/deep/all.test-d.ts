import * as _typings from '@bemedev/core/lib/globals/typings';

const fn = _typings.common.readonly.deep;
const index = _typings.common.readonly.deep;
const is = _typings.common.readonly.deep.is;
const not = _typings.common.readonly.deep.not;

describe('#01 => typings readonly deep all', () => {
  test('#01 => main makes nested properties readonly', () =>
    expectTypeOf(fn({ a: { b: 1 } })).toEqualTypeOf<{
      readonly a: { readonly b: number };
    }>());

  test('#02 => not matches the standalone helper', () =>
    expectTypeOf(fn.not).toEqualTypeOf<typeof not>());

  test('#03 => is matches the standalone helper', () =>
    expectTypeOf(fn.is).toEqualTypeOf<typeof is>());

  test('#04 => main matches the standalone helper', () =>
    expectTypeOf(fn).toMatchTypeOf<typeof index>());
});
