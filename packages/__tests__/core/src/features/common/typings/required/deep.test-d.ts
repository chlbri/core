import * as _typings from '@bemedev/core/lib/globals/typings';

const fn = _typings.common.required.deep;

describe('#01 => typings required deep', () => {
  test('#01 => removes nested undefined', () =>
    expectTypeOf(fn({ a: 1 as number | undefined })).toEqualTypeOf<{
      a: number | undefined;
    }>());

  test('#02 => removes nested optional modifiers', () =>
    expectTypeOf(fn({} as { a?: { b?: number } })).toEqualTypeOf<{
      a: { b?: number };
    }>());

  test('#03 => keeps a function property', () =>
    expectTypeOf(fn({ f: () => 1 })).toEqualTypeOf<{ f: () => 1 }>());
});
