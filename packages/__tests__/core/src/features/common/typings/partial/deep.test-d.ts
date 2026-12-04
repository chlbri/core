import fn from '#core/features/common/typings/partial/deep';

describe('#01 => typings partial deep', () => {
  test('#01 => makes nested properties optional', () =>
    expectTypeOf(fn({ a: { b: 1 } })).toEqualTypeOf<{ a?: { b?: number } }>());

  test('#02 => keeps a function property', () =>
    expectTypeOf(fn({ f: () => 1 })).toEqualTypeOf<{ f?: () => 1 }>());

  test('#03 => keeps nested arrays optional', () =>
    expectTypeOf(fn({ a: [1, 2] })).toEqualTypeOf<{ a?: (number | undefined)[] }>());
});
