import * as _typings from '@bemedev/core/lib/globals/typings';

const is = _typings.objects.require.is;

describe('#01 => typings require is aggregate', () => {
  describe('#01 => callable', () => {
    test('#01 => yields true for a satisfied shape', () =>
      expectTypeOf(is({ a: 1 }, { a: 1 })).toEqualTypeOf<true>());

    test('#02 => yields false for a missing key', () =>
      expectTypeOf(
        is<{ a: 1 }, { b: 2 }>({ a: 1 }, { b: 2 }),
      ).toEqualTypeOf<false>());
  });

  describe('#02 => deep', () => {
    test('#01 => yields true for a fully required object', () =>
      expectTypeOf(is.deep({ a: 1, n: { b: 2 } })).toEqualTypeOf<true>());

    test('#02 => yields false for an optional key', () =>
      expectTypeOf(is.deep<{ a?: 1 }>({})).toEqualTypeOf<false>());
  });
});
