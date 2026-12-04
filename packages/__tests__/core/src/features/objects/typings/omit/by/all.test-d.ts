import * as _typings from '@bemedev/core/lib/globals/typings';

const by = _typings.objects.omit.by;

describe('#01 => typings omit by aggregate', () => {
  describe('#01 => callable', () => {
    test('#01 => removes a value-typed property', () =>
      expectTypeOf(by<{ a: 1; b: 'x' }, [1]>({ a: 1, b: 'x' }, 1)).toEqualTypeOf<{
        b: 'x';
      }>());

    test('#02 => keeps everything without values', () =>
      expectTypeOf(by<{ a: 1 }, []>({ a: 1 })).toEqualTypeOf<{ a: 1 }>());
  });

  describe('#02 => is', () => {
    test('#01 => accepts the omitted shape', () => {
      const check = by.is<{ a: 1; b: 'x' }, [1]>({ a: 1, b: 'x' }, 1);
      expectTypeOf(check<{ b: 'x' }>({ b: 'x' })).toEqualTypeOf<true>();
    });

    test('#02 => rejects the full shape', () => {
      const check = by.is<{ a: 1; b: 'x' }, [1]>({ a: 1, b: 'x' }, 1);
      expectTypeOf(check<{ a: 1 }>({ a: 1 })).toEqualTypeOf<false>();
    });
  });
});
