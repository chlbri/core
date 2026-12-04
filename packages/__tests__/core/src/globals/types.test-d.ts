import type {
  AnyArray,
  Classe,
  Digit,
  EmptyO,
  Equals,
  Fn,
  FnBasic,
  JoinString,
  Letters,
  PossibleString,
  Primitive,
  Primitive2,
  PrimitiveObject,
  PrimitiveS,
  PromisifyMethod,
  RuA,
  ToString,
  TransformPrimitiveS,
  TypeStrings,
  ValuesOf,
} from '#types';

describe('#01 => PrimitiveS', () => {
  test('#01 => is the primitive name union', () =>
    expectTypeOf<PrimitiveS>().toEqualTypeOf<
      'string' | 'number' | 'boolean' | 'bigint' | 'symbol' | 'undefined' | 'null'
    >());

  test('#02 => accepts every PRIMITIVES member', () =>
    expectTypeOf<'null'>().toMatchTypeOf<PrimitiveS>());

  test('#03 => rejects a non primitive name', () =>
    expectTypeOf<'object'>().not.toMatchTypeOf<PrimitiveS>());
});

describe('#02 => TransformPrimitiveS', () => {
  test('#01 => maps string', () =>
    expectTypeOf<TransformPrimitiveS<'string'>>().toEqualTypeOf<string>());

  test('#02 => maps number', () =>
    expectTypeOf<TransformPrimitiveS<'number'>>().toEqualTypeOf<number>());

  test('#03 => maps boolean', () =>
    expectTypeOf<TransformPrimitiveS<'boolean'>>().toEqualTypeOf<boolean>());

  test('#04 => maps bigint', () =>
    expectTypeOf<TransformPrimitiveS<'bigint'>>().toEqualTypeOf<bigint>());

  test('#05 => maps null', () =>
    expectTypeOf<TransformPrimitiveS<'null'>>().toEqualTypeOf<null>());

  test('#06 => maps undefined', () =>
    expectTypeOf<TransformPrimitiveS<'undefined'>>().toEqualTypeOf<undefined>());

  test('#07 => maps symbol', () =>
    expectTypeOf<TransformPrimitiveS<'symbol'>>().toEqualTypeOf<symbol>());

  test('#08 => maps never to never', () =>
    expectTypeOf<TransformPrimitiveS<never>>().toEqualTypeOf<never>());
});

describe('#03 => re-exported common types', () => {
  test('#01 => Primitive2 is the scalar union', () =>
    expectTypeOf<Primitive2>().toEqualTypeOf<string | number | boolean>());

  test('#02 => Primitive adds null and undefined', () =>
    expectTypeOf<Primitive>().toEqualTypeOf<
      string | number | boolean | undefined | null
    >());

  test('#03 => Primitive is assignable to PrimitiveObject', () =>
    expectTypeOf<Primitive>().toMatchTypeOf<PrimitiveObject>());

  test('#04 => Equals is true for identical types', () =>
    expectTypeOf<Equals<1, 1>>().toEqualTypeOf<true>());

  test('#05 => Equals is false for distinct types', () =>
    expectTypeOf<Equals<1, 2>>().toEqualTypeOf<false>());

  test('#06 => TypeStrings is the typeof name union', () =>
    expectTypeOf<TypeStrings>().toEqualTypeOf<
      | 'string'
      | 'number'
      | 'boolean'
      | 'bigint'
      | 'symbol'
      | 'undefined'
      | 'object'
      | 'function'
    >());

  test('#07 => Classe matches a constructor', () =>
    expectTypeOf<typeof Date>().toMatchTypeOf<Classe>());
});

describe('#04 => re-exported array types', () => {
  test('#01 => RuA is a readonly unknown array', () =>
    expectTypeOf<RuA>().toEqualTypeOf<readonly unknown[]>());

  test('#02 => AnyArray wraps the element type', () =>
    expectTypeOf<AnyArray<number>>().toEqualTypeOf<
      ReadonlyArray<number> | number[]
    >());

  test('#03 => AnyArray defaults to unknown', () =>
    expectTypeOf<AnyArray>().toEqualTypeOf<ReadonlyArray<unknown> | unknown[]>());
});

describe('#05 => re-exported function types', () => {
  test('#01 => Fn builds a callable signature', () =>
    expectTypeOf<Fn<[number], string>>().toEqualTypeOf<(value: number) => string>());

  test('#02 => FnBasic intersects extensions with the function', () =>
    expectTypeOf<FnBasic<() => 1, { tag: 'x' }>>().toEqualTypeOf<
      (() => 1) & { tag: 'x' }
    >());
});

describe('#06 => re-exported number types', () => {
  test('#01 => ToString stringifies a number literal', () =>
    expectTypeOf<ToString<42>>().toEqualTypeOf<'42'>());

  test('#02 => ToString keeps a string literal', () =>
    expectTypeOf<ToString<'ab'>>().toEqualTypeOf<'ab'>());

  test('#03 => Digit is the decimal digit union', () =>
    expectTypeOf<Digit>().toEqualTypeOf<0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9>());
});

describe('#07 => re-exported object types', () => {
  test('#01 => EmptyO is the empty object type', () =>
    expectTypeOf<EmptyO>().toEqualTypeOf<{}>());

  test('#02 => ValuesOf collects property types', () =>
    expectTypeOf<ValuesOf<{ a: 1; b: 'x' }>>().toEqualTypeOf<1 | 'x'>());

  test('#03 => ValuesOf filters by the second argument', () =>
    expectTypeOf<ValuesOf<{ a: 1; b: 'x' }, string>>().toEqualTypeOf<'x'>());
});

describe('#08 => re-exported promise types', () => {
  test('#01 => PromisifyMethod wraps a sync result', () =>
    expectTypeOf<PromisifyMethod<() => number>>().toEqualTypeOf<
      () => Promise<number>
    >());

  test('#02 => PromisifyMethod keeps an async function', () =>
    expectTypeOf<PromisifyMethod<() => Promise<number>>>().toEqualTypeOf<
      () => Promise<number>
    >());

  test('#03 => PromisifyMethod drops non functions', () =>
    expectTypeOf<PromisifyMethod<number>>().toEqualTypeOf<never>());
});

describe('#09 => re-exported string types', () => {
  test('#01 => PossibleString is the interpolation union', () =>
    expectTypeOf<PossibleString>().toEqualTypeOf<
      string | number | bigint | boolean | null | undefined
    >());

  test('#02 => JoinString joins with a space', () =>
    expectTypeOf<JoinString<['a', 'b']>>().toEqualTypeOf<'a b'>());

  test('#03 => JoinString joins with a custom separator', () =>
    expectTypeOf<JoinString<['a', 'b'], '-'>>().toEqualTypeOf<'a-b'>());

  test('#04 => Letters covers both letter cases', () =>
    expectTypeOf<'a'>().toMatchTypeOf<Letters>());

  test('#05 => Letters covers uppercase letters', () =>
    expectTypeOf<'Z'>().toMatchTypeOf<Letters>());
});
