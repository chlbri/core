import * as _castings from '@bemedev/core/lib/globals/castings';

const fn = _castings.common.partial;
const deep = _castings.common.partial.deep;

describe('#01 => partial all', () => {
  test('#01 => main makes properties optional', () =>
    expectTypeOf(fn({ a: 1 })).toEqualTypeOf<{ a?: number }>());

  test('#02 => deep makes nested properties optional', () =>
    expectTypeOf(fn.deep({ a: { b: 1 } })).toEqualTypeOf<{ a?: { b?: number } }>());

  test('#03 => deep matches the standalone helper', () =>
    expectTypeOf(fn.deep).toEqualTypeOf<typeof deep>());
});
