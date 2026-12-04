import * as _typings from '@bemedev/core/lib/globals/typings';

const is = _typings.objects.readonly.is;

describe('#01 => typings readonly is', () => {
  test('#01 => yields true for an object', () =>
    expectTypeOf(is({ a: 1 })).toEqualTypeOf<true>());

  test('#02 => yields true for an array', () =>
    expectTypeOf(is<string[]>([])).toEqualTypeOf<true>());

  test('#03 => yields true for a nested object', () =>
    expectTypeOf(is({ a: { b: 1 } })).toEqualTypeOf<true>());
});
