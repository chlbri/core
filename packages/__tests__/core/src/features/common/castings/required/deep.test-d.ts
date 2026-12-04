import * as _castings from '@bemedev/core/lib/globals/castings';

const fn = _castings.common.required.deep;

describe('#01 => required deep', () => {
  test('#01 => removes nested undefined', () =>
    expectTypeOf(fn({ a: 1 as number | undefined })).toEqualTypeOf<{
      a: number | undefined;
    }>());

  test('#02 => removes optional modifiers', () =>
    expectTypeOf(fn({} as { a?: number })).toEqualTypeOf<{ a: number }>());

  test('#03 => keeps a function property', () =>
    expectTypeOf(fn({ f: () => 1 })).toEqualTypeOf<{ f: () => 1 }>());
});
