import * as _typings from '@bemedev/core/lib/globals/typings';

const is = _typings.objects.readonly.deep.not.is;

describe('#01 => typings readonly deep not is', () => {
  test('#01 => yields true for a mutable object', () =>
    expectTypeOf(is({ a: 1 })).toEqualTypeOf<true>());

  test('#02 => yields true for a nested mutable object', () =>
    expectTypeOf(is({ a: { b: 1 } })).toEqualTypeOf<true>());

  test('#03 => yields true for a mutable array', () =>
    expectTypeOf(is<string[]>([])).toEqualTypeOf<true>());
});
