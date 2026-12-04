import is from '#core/features/objects/typings/require/is/index';

describe('#01 => typings require is', () => {
  test('#01 => yields true for a satisfied shape', () =>
    expectTypeOf(is({ a: 1, b: 2 }, { a: 1 })).toEqualTypeOf<true>());

  test('#02 => yields false for a missing key', () =>
    expectTypeOf(is<{ a: 1 }, { b: 2 }>({ a: 1 }, { b: 2 })).toEqualTypeOf<false>());

  test('#03 => yields true without requirements', () =>
    expectTypeOf(is<{ a: 1 }, {}>({ a: 1 }, {})).toEqualTypeOf<true>());

  test('#04 => yields false for a mismatched value', () =>
    expectTypeOf(is<{ a: 1 }, { a: 2 }>({ a: 1 }, { a: 2 })).toEqualTypeOf<false>());
});
