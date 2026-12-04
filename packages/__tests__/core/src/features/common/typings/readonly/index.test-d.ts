import * as _typings from '@bemedev/core/lib/globals/typings';

const fn = _typings.common.readonly;

describe('#01 => typings readonly', () => {
  test('#01 => adds readonly at the top level', () =>
    expectTypeOf(fn({ a: 1 })).toEqualTypeOf<{ readonly a: number }>());

  test('#02 => keeps nested properties mutable', () =>
    expectTypeOf(fn({ a: { b: 1 } })).toEqualTypeOf<{
      readonly a: { b: number };
    }>());

  test('#03 => explicit generic is readonly', () =>
    expectTypeOf(fn<{ a: number }>()).toEqualTypeOf<{ readonly a: number }>());
});
