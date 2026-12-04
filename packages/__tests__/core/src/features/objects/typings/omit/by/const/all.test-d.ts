import * as _typings from '@bemedev/core/lib/globals/typings';

const by = _typings.objects.omit.by.const;

describe('#01 => typings omit by const aggregate', () => {
  describe('#01 => callable', () => {
    test('#01 => removes a literal value', () =>
      expectTypeOf(by({ a: 1, b: 2 }, 1)).toEqualTypeOf<{}>());

    test('#02 => keeps everything without values', () =>
      expectTypeOf(by({ a: 1 })).toEqualTypeOf<{ readonly a: 1 }>());
  });

  describe('#02 => is', () => {
    test('#01 => accepts the omitted shape', () => {
      const check = by.is({ a: 1, b: 2 }, 1);
      expectTypeOf(check<{ b: 2 }>({ b: 2 })).toEqualTypeOf<true>();
    });

    test('#02 => accepts the full shape', () => {
      const check = by.is({ a: 1, b: 2 }, 1);
      expectTypeOf(check<{ a: 1 }>({ a: 1 })).toEqualTypeOf<true>();
    });
  });
});
