import * as _typings from '@bemedev/core/lib/globals/typings';

const require = _typings.objects.require;

describe('#01 => typings require aggregate', () => {
  describe('#01 => callable', () => {
    test('#01 => intersects two objects', () =>
      expectTypeOf(require({ a: 1 }, { b: 2 })).toMatchTypeOf<{
        a: number;
        b: number;
      }>());

    test('#02 => keeps an empty extension', () =>
      expectTypeOf(require<{ a: 1 }, {}>({ a: 1 }, {})).toMatchTypeOf<{ a: 1 }>());
  });

  describe('#02 => const', () => {
    test('#01 => intersects two literal objects', () =>
      expectTypeOf(require.const({ a: 1 }, { b: 2 })).toMatchTypeOf<{
        a: 1;
        b: 2;
      }>());

    test('#02 => keeps an empty extension', () =>
      expectTypeOf(require.const({ a: 1 }, {})).toMatchTypeOf<{ a: 1 }>());
  });

  describe('#03 => strict', () => {
    test('#01 => requires the given keys', () =>
      expectTypeOf(require.strict<{ a?: 1 }, { a: 1 }>({}, { a: 1 })).toMatchTypeOf<{
        a: 1;
      }>());

    test('#02 => keeps an empty requirement', () =>
      expectTypeOf(require.strict<{ a: 1 }, {}>({ a: 1 }, {})).toMatchTypeOf<{
        a: 1;
      }>());
  });

  describe('#04 => is', () => {
    test('#01 => yields true for a satisfied shape', () =>
      expectTypeOf(require.is({ a: 1 }, { a: 1 })).toEqualTypeOf<true>());

    test('#02 => yields false for a missing key', () =>
      expectTypeOf(
        require.is<{ a: 1 }, { b: 2 }>({ a: 1 }, { b: 2 }),
      ).toEqualTypeOf<false>());
  });

  describe('#05 => is deep', () => {
    test('#01 => yields true for a fully required object', () =>
      expectTypeOf(require.is.deep({ a: 1, n: { b: 2 } })).toEqualTypeOf<true>());

    test('#02 => yields false for an optional key', () =>
      expectTypeOf(require.is.deep<{ a?: 1 }>({})).toEqualTypeOf<false>());
  });
});
