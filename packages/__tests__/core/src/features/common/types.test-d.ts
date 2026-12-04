import type {
  Cast,
  Checker2,
  Classe,
  Defaulted,
  Equals,
  KeyTypes,
  Keys,
  LastOfUnion,
  NExclude,
  NExtract,
  NonN,
  NotUndefined,
  Nu,
  Primitive,
  Primitive2,
  PrimitiveObject,
  PrimitiveObjectMap,
  SingleOrArray,
  SingleOrRecursiveArrayOf,
  SoA,
  SoRa,
  TypeStrings,
  Un,
  UndefinedHelper,
  Undefiny,
  UnionKeys,
  UnionNOmit,
  UnionOmit,
  UnionToIntersection,
  UnionToTuple,
  _UnionToIntersection1,
  _UnionToIntersection2,
} from '#core/features/common/types';

describe('#01 => SingleOrRecursiveArrayOf', () => {
  test('#01 => accepts the leaf value', () =>
    expectTypeOf<number>().toMatchTypeOf<SingleOrRecursiveArrayOf<number>>());

  test('#02 => accepts a nested array', () =>
    expectTypeOf<number[][]>().toMatchTypeOf<SingleOrRecursiveArrayOf<number>>());

  test('#03 => accepts a readonly array', () =>
    expectTypeOf<readonly number[]>().toMatchTypeOf<
      SingleOrRecursiveArrayOf<number>
    >());

  test('#04 => rejects another leaf type', () =>
    expectTypeOf<string>().not.toMatchTypeOf<SingleOrRecursiveArrayOf<number>>());
});

describe('#02 => SoRa', () => {
  test('#01 => matches SingleOrRecursiveArrayOf', () =>
    expectTypeOf<SoRa<number>>().toEqualTypeOf<SingleOrRecursiveArrayOf<number>>());

  test('#02 => accepts a nested array', () =>
    expectTypeOf<number[][]>().toMatchTypeOf<SoRa<number>>());
});

describe('#03 => SingleOrArray', () => {
  test('#01 => is the single or array union', () =>
    expectTypeOf<SingleOrArray<number>>().toEqualTypeOf<
      number | number[] | ReadonlyArray<number>
    >());

  test('#02 => accepts the single value', () =>
    expectTypeOf<number>().toMatchTypeOf<SingleOrArray<number>>());

  test('#03 => accepts a readonly array', () =>
    expectTypeOf<readonly number[]>().toMatchTypeOf<SingleOrArray<number>>());
});

describe('#04 => SoA', () => {
  test('#01 => matches SingleOrArray', () =>
    expectTypeOf<SoA<string>>().toEqualTypeOf<SingleOrArray<string>>());

  test('#02 => accepts a mutable array', () =>
    expectTypeOf<string[]>().toMatchTypeOf<SoA<string>>());
});

describe('#05 => Primitive2', () => {
  test('#01 => is the scalar union', () =>
    expectTypeOf<Primitive2>().toEqualTypeOf<string | number | boolean>());

  test('#02 => accepts a boolean', () =>
    expectTypeOf<boolean>().toMatchTypeOf<Primitive2>());

  test('#03 => rejects null', () =>
    expectTypeOf<null>().not.toMatchTypeOf<Primitive2>());
});

describe('#06 => Primitive', () => {
  test('#01 => is the primitive union', () =>
    expectTypeOf<Primitive>().toEqualTypeOf<
      string | number | boolean | undefined | null
    >());

  test('#02 => accepts null', () => expectTypeOf<null>().toMatchTypeOf<Primitive>());

  test('#03 => rejects an object', () =>
    expectTypeOf<{}>().not.toMatchTypeOf<Primitive>());
});

describe('#07 => PrimitiveObjectMap', () => {
  test('#01 => equals a record of primitive objects', () =>
    expectTypeOf<PrimitiveObjectMap>().toEqualTypeOf<
      Record<Keys, PrimitiveObject>
    >());

  test('#02 => accepts a nested map', () =>
    expectTypeOf<{ a: { b: [1, 'x'] } }>().toMatchTypeOf<PrimitiveObjectMap>());

  test('#03 => rejects a function value', () =>
    expectTypeOf<{ a: () => number }>().not.toMatchTypeOf<PrimitiveObjectMap>());
});

describe('#08 => PrimitiveObject', () => {
  test('#01 => equals its recursive union expansion', () =>
    expectTypeOf<PrimitiveObject>().toEqualTypeOf<
      | Primitive
      | PrimitiveObjectMap
      | PrimitiveObject[]
      | ReadonlyArray<PrimitiveObject>
    >());

  test('#02 => accepts a primitive', () =>
    expectTypeOf<number>().toMatchTypeOf<PrimitiveObject>());

  test('#03 => accepts an array of objects', () =>
    expectTypeOf<{ a: number }[]>().toMatchTypeOf<PrimitiveObject>());

  test('#04 => rejects a function', () =>
    expectTypeOf<() => number>().not.toMatchTypeOf<PrimitiveObject>());
});

describe('#09 => NExtract', () => {
  test('#01 => keeps a matching member', () =>
    expectTypeOf<NExtract<'a' | 'b', 'a'>>().toEqualTypeOf<'a'>());

  test('#02 => keeps both matching members', () =>
    expectTypeOf<NExtract<'a' | 'b', 'a' | 'b'>>().toEqualTypeOf<'a' | 'b'>());
});

describe('#10 => NExclude', () => {
  test('#01 => removes a matching member', () =>
    expectTypeOf<NExclude<'a' | 'b', 'a'>>().toEqualTypeOf<'b'>());

  test('#02 => removes every member', () =>
    expectTypeOf<NExclude<'a' | 'b', 'a' | 'b'>>().toEqualTypeOf<never>());
});

describe('#11 => NotUndefined', () => {
  test('#01 => strips undefined', () =>
    expectTypeOf<NotUndefined<string | undefined>>().toEqualTypeOf<string>());

  test('#02 => keeps a plain type', () =>
    expectTypeOf<NotUndefined<number>>().toEqualTypeOf<number>());
});

describe('#12 => Nu', () => {
  test('#01 => matches NotUndefined', () =>
    expectTypeOf<Nu<string | undefined>>().toEqualTypeOf<
      NotUndefined<string | undefined>
    >());

  test('#02 => strips undefined', () =>
    expectTypeOf<Nu<number | undefined>>().toEqualTypeOf<number>());
});

describe('#13 => Undefiny', () => {
  test('#01 => widens with undefined', () =>
    expectTypeOf<Undefiny<string>>().toEqualTypeOf<string | undefined>());

  test('#02 => keeps undefined when present', () =>
    expectTypeOf<Undefiny<null>>().toEqualTypeOf<null | undefined>());
});

describe('#14 => Un', () => {
  test('#01 => matches Undefiny', () =>
    expectTypeOf<Un<number>>().toEqualTypeOf<Undefiny<number>>());

  test('#02 => widens with undefined', () =>
    expectTypeOf<Un<boolean>>().toEqualTypeOf<boolean | undefined>());
});

describe('#15 => Cast', () => {
  test('#01 => keeps a type that extends the target', () =>
    expectTypeOf<Cast<'a', string>>().toEqualTypeOf<'a'>());

  test('#02 => falls back when it does not extend', () =>
    expectTypeOf<Cast<number, string>>().toEqualTypeOf<string>());
});

describe('#16 => Keys', () => {
  test('#01 => is every object key type', () =>
    expectTypeOf<Keys>().toEqualTypeOf<string | number | symbol>());

  test('#02 => accepts a symbol', () =>
    expectTypeOf<symbol>().toMatchTypeOf<Keys>());
});

describe('#17 => TypeStrings', () => {
  test('#01 => is the typeof string union', () =>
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

  test('#02 => accepts the object name', () =>
    expectTypeOf<'object'>().toMatchTypeOf<TypeStrings>());

  test('#03 => rejects null', () =>
    expectTypeOf<'null'>().not.toMatchTypeOf<TypeStrings>());
});

describe('#18 => KeyTypes', () => {
  test('#01 => accepts nested typeof names', () =>
    expectTypeOf<{ a: 'string'; b: { c: 'number' } }>().toMatchTypeOf<KeyTypes>());

  test('#02 => accepts a checker', () =>
    expectTypeOf<{
      a: (value: unknown) => value is string;
    }>().toMatchTypeOf<KeyTypes>());

  test('#03 => rejects an unrelated value', () =>
    expectTypeOf<{ a: 123 }>().not.toMatchTypeOf<KeyTypes>());
});

describe('#19 => NonN', () => {
  test('#01 => narrows a plain type', () =>
    expectTypeOf<NonN<string>>().toEqualTypeOf<string>());

  test('#02 => yields any for an undefined union', () =>
    expectTypeOf<NonN<string | undefined>>().toEqualTypeOf<any>());

  test('#03 => yields any for null', () =>
    expectTypeOf<NonN<null>>().toEqualTypeOf<any>());
});

describe('#20 => Defaulted', () => {
  test('#01 => yields the fallback for undefined', () =>
    expectTypeOf<Defaulted<string | undefined, 'x'>>().toEqualTypeOf<'x'>());

  test('#02 => yields the fallback for null', () =>
    expectTypeOf<Defaulted<string | null, 'x'>>().toEqualTypeOf<'x'>());

  test('#03 => yields never for never', () =>
    expectTypeOf<Defaulted<never, never>>().toEqualTypeOf<never>());

  test('#04 => yields the fallback for a non-nullable type', () =>
    expectTypeOf<Defaulted<string, 'x'>>().toEqualTypeOf<'x'>());
});

describe('#21 => UnionKeys', () => {
  test('#01 => unions every key', () =>
    expectTypeOf<UnionKeys<{ a: 1 } | { b: 2 }>>().toEqualTypeOf<'a' | 'b'>());

  test('#02 => yields the keys of a primitive', () =>
    expectTypeOf<UnionKeys<string>>().toEqualTypeOf<keyof string>());
});

describe('#22 => _UnionToIntersection1', () => {
  test('#01 => intersects object members', () =>
    expectTypeOf<_UnionToIntersection1<{ a: 1 } | { b: 2 }>>().toEqualTypeOf<
      { a: 1 } & { b: 2 }
    >());

  test('#02 => preserves boolean', () =>
    expectTypeOf<_UnionToIntersection1<boolean>>().toEqualTypeOf<boolean>());
});

describe('#23 => _UnionToIntersection2', () => {
  test('#01 => builds the property intersection', () =>
    expectTypeOf<_UnionToIntersection2<{ a: 1 } | { b: 2 }>>().toEqualTypeOf<{
      a: 1;
      b: 2;
    }>());

  test('#02 => maps the properties of boolean', () =>
    expectTypeOf<_UnionToIntersection2<boolean>>().toEqualTypeOf<{
      [K in keyof boolean]: boolean[K];
    }>());
});

describe('#24 => UnionToIntersection', () => {
  test('#01 => intersects object members', () =>
    expectTypeOf<UnionToIntersection<{ a: 1 } | { b: 2 }>>().toEqualTypeOf<{
      a: 1;
      b: 2;
    }>());

  test('#02 => maps the properties of boolean', () =>
    expectTypeOf<UnionToIntersection<boolean>>().toEqualTypeOf<{
      [K in keyof boolean]: boolean[K];
    }>());
});

describe('#25 => UnionOmit', () => {
  test('#01 => omits across every member', () =>
    expectTypeOf<UnionOmit<{ a: 1; b: 2 } | { a: 3; c: 4 }, 'a'>>().toEqualTypeOf<
      { b: 2 } | { c: 4 }
    >());

  test('#02 => removes a shared key', () =>
    expectTypeOf<UnionOmit<{ a: 1 } | { a: 2 }, 'a'>>().toEqualTypeOf<{}>());
});

describe('#26 => UnionNOmit', () => {
  test('#01 => omits across every member', () =>
    expectTypeOf<UnionNOmit<{ a: 1; b: 2 } | { a: 3; c: 4 }, 'a'>>().toEqualTypeOf<
      { b: 2 } | { c: 4 }
    >());

  test('#02 => matches UnionOmit', () =>
    expectTypeOf<UnionNOmit<{ a: 1; b: 2 }, 'a'>>().toEqualTypeOf<
      UnionOmit<{ a: 1; b: 2 }, 'a'>
    >());
});

describe('#27 => LastOfUnion', () => {
  test('#01 => yields the last member', () =>
    expectTypeOf<LastOfUnion<'a' | 'b' | 'c'>>().toEqualTypeOf<'c'>());

  test('#02 => yields the only member', () =>
    expectTypeOf<LastOfUnion<'a'>>().toEqualTypeOf<'a'>());
});

describe('#28 => UnionToTuple', () => {
  test('#01 => builds a tuple', () =>
    expectTypeOf<UnionToTuple<'a' | 'b'>>().toEqualTypeOf<['a', 'b']>());

  test('#02 => keeps a single member', () =>
    expectTypeOf<UnionToTuple<'a'>>().toEqualTypeOf<['a']>());

  test('#03 => yields an empty tuple for never', () =>
    expectTypeOf<UnionToTuple<never>>().toEqualTypeOf<[]>());
});

describe('#29 => Checker2', () => {
  test('#01 => is a type guard for the target', () =>
    expectTypeOf<Checker2<string>>().toEqualTypeOf<
      (value: unknown) => value is string
    >());

  test('#02 => defaults to unknown', () =>
    expectTypeOf<Checker2>().toEqualTypeOf<(value: unknown) => value is unknown>());
});

describe('#30 => Equals', () => {
  test('#01 => true for identical objects', () =>
    expectTypeOf<Equals<{ a: 1 }, { a: 1 }>>().toEqualTypeOf<true>());

  test('#02 => false for different primitive types', () =>
    expectTypeOf<Equals<string, number>>().toEqualTypeOf<false>());

  test('#03 => false for a literal and its base type', () =>
    expectTypeOf<Equals<'a', string>>().toEqualTypeOf<false>());
});

describe('#31 => Classe', () => {
  test('#01 => is a hasInstance holder', () =>
    expectTypeOf<Classe>().toEqualTypeOf<{
      [Symbol.hasInstance]: (...args: any[]) => boolean;
    }>());

  test('#02 => accepts the Error constructor', () =>
    expectTypeOf<typeof Error>().toMatchTypeOf<Classe>());
});

describe('#32 => UndefinedHelper', () => {
  test('#01 => is the sentinel shape', () =>
    expectTypeOf<UndefinedHelper>().toEqualTypeOf<{
      readonly __NO_TYPE__: '@bemedev/addons/NO_TYPE';
    }>());

  test('#02 => carries the literal sentinel', () =>
    expectTypeOf<
      UndefinedHelper['__NO_TYPE__']
    >().toEqualTypeOf<'@bemedev/addons/NO_TYPE'>());
});
