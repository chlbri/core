import * as _castings from '@bemedev/core/lib/globals/castings';

const fn = _castings.common.partial.deep;

describe('#01 => partial deep', () => {
  test('#01 => makes nested properties optional', () =>
    expectTypeOf(fn({ a: { b: 1 } })).toEqualTypeOf<{ a?: { b?: number } }>());

  test('#02 => keeps a function property', () =>
    expectTypeOf(fn({ f: () => 1 })).toEqualTypeOf<{ f?: () => 1 }>());

  test('#03 => keeps a primitive value', () =>
    expectTypeOf(fn(1)).toEqualTypeOf<number>());
});
