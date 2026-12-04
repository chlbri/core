import * as _castings from '@bemedev/core/lib/globals/castings';

const fn = _castings.common.readonly.deep.not;

describe('#01 => readonly deep not', () => {
  test('#01 => removes nested readonly', () =>
    expectTypeOf(fn({ a: { b: 1 } } as const)).toEqualTypeOf<{ a: { b: 1 } }>());

  test('#02 => keeps literals at the top level', () =>
    expectTypeOf(fn({ a: 1 } as const)).toEqualTypeOf<{ a: 1 }>());
});
