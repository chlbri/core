import * as _typings from '@bemedev/core/lib/globals/typings';

const omit = _typings.objects.omit;

describe('#01 => typings omit aggregate', () => {
  describe('#01 => callable', () => {
    test('#01 => removes a key', () =>
      expectTypeOf(omit({ a: 1, b: 2 }, 'a')).toEqualTypeOf<{ b: number }>());

    test('#02 => keeps everything without keys', () =>
      expectTypeOf(omit({ a: 1 })).toEqualTypeOf<{ a: number }>());
  });

  describe('#02 => const', () => {
    test('#01 => removes a literal key', () =>
      expectTypeOf(omit.const({ a: 1, b: 2 }, 'a')).toEqualTypeOf<{
        readonly b: 2;
      }>());

    test('#02 => keeps a literal copy without keys', () =>
      expectTypeOf(omit.const({ a: 1 } as const)).toEqualTypeOf<{
        readonly a: 1;
      }>());
  });

  describe('#03 => is', () => {
    test('#01 => accepts the omitted shape', () => {
      const check = omit.is({ a: 1, b: 2 }, 'a');
      expectTypeOf(check({ b: 2 })).toEqualTypeOf<true>();
    });

    test('#02 => rejects the full shape', () => {
      const check = omit.is({ a: 1, b: 2 }, 'a');
      expectTypeOf(check({ a: 1 })).toEqualTypeOf<false>();
    });
  });

  describe('#04 => by', () => {
    test('#01 => removes a value-typed property', () =>
      expectTypeOf(
        omit.by<{ a: 1; b: 'x' }, [1]>({ a: 1, b: 'x' }, 1),
      ).toEqualTypeOf<{ b: 'x' }>());

    test('#02 => keeps everything without values', () =>
      expectTypeOf(omit.by<{ a: 1 }, []>({ a: 1 })).toEqualTypeOf<{ a: 1 }>());
  });

  describe('#05 => by is', () => {
    test('#01 => accepts the omitted shape', () => {
      const check = omit.by.is<{ a: 1; b: 'x' }, [1]>({ a: 1, b: 'x' }, 1);
      expectTypeOf(check<{ b: 'x' }>({ b: 'x' })).toEqualTypeOf<true>();
    });

    test('#02 => rejects the full shape', () => {
      const check = omit.by.is<{ a: 1; b: 'x' }, [1]>({ a: 1, b: 'x' }, 1);
      expectTypeOf(check<{ a: 1 }>({ a: 1 })).toEqualTypeOf<false>();
    });
  });

  describe('#06 => by const', () => {
    test('#01 => removes a literal value', () =>
      expectTypeOf(omit.by.const({ a: 1, b: 2 }, 1)).toEqualTypeOf<{}>());

    test('#02 => keeps everything without values', () =>
      expectTypeOf(omit.by.const({ a: 1 })).toEqualTypeOf<{ readonly a: 1 }>());
  });

  describe('#07 => by const is', () => {
    test('#01 => accepts the omitted shape', () => {
      const check = omit.by.const.is({ a: 1, b: 2 }, 1);
      expectTypeOf(check<{ b: 2 }>({ b: 2 })).toEqualTypeOf<true>();
    });

    test('#02 => accepts the full shape', () => {
      const check = omit.by.const.is({ a: 1, b: 2 }, 1);
      expectTypeOf(check<{ a: 1 }>({ a: 1 })).toEqualTypeOf<true>();
    });
  });
});
