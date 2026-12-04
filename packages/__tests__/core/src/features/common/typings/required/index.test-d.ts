import * as _typings from '@bemedev/core/lib/globals/typings';

const fn = _typings.common.required;

describe('#01 => typings required', () => {
  test('#01 => makes properties required', () =>
    expectTypeOf(fn({} as { a?: number })).toEqualTypeOf<{ a: number }>());

  test('#02 => keeps a required property', () =>
    expectTypeOf(fn({ a: 1 })).toEqualTypeOf<{ a: number }>());

  test('#03 => keeps an undefined property type', () =>
    expectTypeOf(fn({ a: 1 as number | undefined })).toEqualTypeOf<{
      a: number | undefined;
    }>());
});
