import * as _typings from '@bemedev/core/lib/globals/typings';

const forceCast = _typings.objects.readonly.forceCast;

describe('#01 => typings readonly forceCast', () => {
  test('#01 => yields a readonly object', () =>
    expectTypeOf(forceCast<{ a: 1 }>()).toEqualTypeOf<{ readonly a: 1 }>());

  test('#02 => ignores the argument', () =>
    expectTypeOf(forceCast<{ a: 1 }>(1)).toEqualTypeOf<{ readonly a: 1 }>());

  test('#03 => keeps nested objects mutable', () =>
    expectTypeOf(forceCast<{ a: { b: 1 } }>()).toEqualTypeOf<{
      readonly a: { b: 1 };
    }>());
});
