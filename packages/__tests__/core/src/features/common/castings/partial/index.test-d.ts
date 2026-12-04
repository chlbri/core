import * as _castings from '@bemedev/core/lib/globals/castings';

const fn = _castings.common.partial;

describe('#01 => partial cast', () => {
  test('#01 => makes top-level properties optional', () =>
    expectTypeOf(fn({ a: 1 })).toEqualTypeOf<{ a?: number }>());

  test('#02 => keeps nested properties required', () =>
    expectTypeOf(fn({ a: { b: 1 } })).toEqualTypeOf<{ a?: { b: number } }>());

  test('#03 => explicit generic is partial', () =>
    expectTypeOf(fn<{ a: number }>({ a: 1 })).toEqualTypeOf<{ a?: number }>());
});
