import * as _castings from '@bemedev/core/lib/globals/castings';

const fn = _castings.common.readonly.deep;
const not = _castings.common.readonly.deep.not;

describe('#01 => readonly deep all', () => {
  test('#01 => main makes nested properties readonly', () =>
    expectTypeOf(fn({ a: { b: 1 } })).toEqualTypeOf<{
      readonly a: { readonly b: number };
    }>());

  test('#02 => not matches the standalone helper', () =>
    expectTypeOf(fn.not).toEqualTypeOf<typeof not>());

  test('#03 => not removes nested readonly', () =>
    expectTypeOf(fn.not({ a: { b: 1 } } as const)).toEqualTypeOf<{ a: { b: 1 } }>());
});
