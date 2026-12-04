import deep from '#core/features/objects/typings/require/is/deep';

describe('#01 => typings require is deep', () => {
  test('#01 => yields true for a fully required object', () =>
    expectTypeOf(deep({ a: 1, n: { b: 2 } })).toEqualTypeOf<true>());

  test('#02 => yields false for an optional key', () =>
    expectTypeOf(deep<{ a?: 1 }>({})).toEqualTypeOf<false>());

  test('#03 => yields false for a nested optional key', () =>
    expectTypeOf(deep<{ n: { b?: 1 } }>({ n: {} })).toEqualTypeOf<false>());

  test('#04 => yields true for an empty object', () =>
    expectTypeOf(deep<{}>({})).toEqualTypeOf<true>());
});
