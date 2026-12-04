import * as _castings from '@bemedev/core/lib/globals/castings';

const fn = _castings.common.readonly;

describe('#01 => readonly cast', () => {
  test('#01 => adds readonly at the top level', () =>
    expectTypeOf(fn({ a: 1 })).toEqualTypeOf<{ readonly a: number }>());

  test('#02 => keeps nested properties mutable', () =>
    expectTypeOf(fn({ a: { b: 1 } })).toEqualTypeOf<{
      readonly a: { b: number };
    }>());

  test('#03 => keeps a primitive type', () =>
    expectTypeOf(fn(1)).toEqualTypeOf<Readonly<number>>());
});
