import * as _typings from '@bemedev/core/lib/globals/typings';

const fn = _typings.common.required;
const deep = _typings.common.required.deep;
const is = _typings.common.required.is;

describe('#01 => typings required all', () => {
  test('#01 => main makes properties required', () =>
    expectTypeOf(fn({} as { a?: number })).toEqualTypeOf<{ a: number }>());

  test('#02 => deep matches the standalone helper', () =>
    expectTypeOf(fn.deep).toEqualTypeOf<typeof deep>());

  test('#03 => is matches the standalone helper', () =>
    expectTypeOf(fn.is).toEqualTypeOf<typeof is>());

  test('#04 => deep removes nested undefined', () =>
    expectTypeOf(fn.deep({ a: 1 as number | undefined })).toEqualTypeOf<{
      a: number | undefined;
    }>());

  test('#05 => is is false for undefined', () =>
    expectTypeOf(fn.is(undefined as undefined)).toEqualTypeOf<false>());
});
