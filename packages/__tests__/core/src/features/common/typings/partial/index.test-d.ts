import * as _typings from '@bemedev/core/lib/globals/typings';

const fn = _typings.common.partial;

describe('#01 => typings partial', () => {
  test('#01 => makes properties optional', () =>
    expectTypeOf(fn({ a: 1 })).toEqualTypeOf<{ a?: number }>());

  test('#02 => keeps nested properties required', () =>
    expectTypeOf(fn({ a: { b: 1 } })).toEqualTypeOf<{ a?: { b: number } }>());

  test('#03 => explicit generic is partial', () =>
    expectTypeOf(fn<{ a: number }>()).toEqualTypeOf<{ a?: number }>());
});
