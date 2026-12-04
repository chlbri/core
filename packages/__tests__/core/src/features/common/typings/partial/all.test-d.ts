import * as _typings from '@bemedev/core/lib/globals/typings';

const fn = _typings.common.partial;
const deep = _typings.common.partial.deep;

describe('#01 => typings partial all', () => {
  test('#01 => main makes properties optional', () =>
    expectTypeOf(fn({ a: 1 })).toEqualTypeOf<{ a?: number }>());

  test('#02 => deep matches the standalone helper', () =>
    expectTypeOf(fn.deep).toEqualTypeOf<typeof deep>());

  test('#03 => deep makes nested properties optional', () =>
    expectTypeOf(fn.deep({ a: { b: 1 } })).toEqualTypeOf<{ a?: { b?: number } }>());
});
