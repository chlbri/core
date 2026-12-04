import * as _typings from '@bemedev/core/lib/globals/typings';

const not = _typings.objects.readonly.not;

describe('#01 => typings readonly not aggregate', () => {
  describe('#01 => callable', () => {
    test('#01 => removes readonly', () =>
      expectTypeOf(not<{ readonly a: 1 }>({ a: 1 })).toEqualTypeOf<{ a: 1 }>());

    test('#02 => keeps a mutable object', () =>
      expectTypeOf(not({ a: 1 })).toEqualTypeOf<{ a: 1 }>());
  });

  describe('#02 => is', () => {
    test('#01 => yields true for a mutable object', () =>
      expectTypeOf(not.is({ a: 1 })).toEqualTypeOf<true>());

    test('#02 => yields true for a mutable array', () =>
      expectTypeOf(not.is<string[]>([])).toEqualTypeOf<true>());
  });
});
