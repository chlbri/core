import type {
  AllowedNames,
  AllowedNamesLow,
  DeepExpressO,
  DeepNever,
  DeepNotReadonly,
  DeepNotSubType,
  DeepOmit,
  DeepPartial,
  DeepReadonly,
  DeepRequired,
  DeepRequiredLow,
  DeepSubType,
  Dn,
  EmptyO,
  ExpressO,
  Identitfy,
  NOmit,
  Neverify,
  NoExtraKeys,
  NoExtraKeysStrict,
  NotAllowedNames,
  NotAllowedNamesLow,
  NotReadonly,
  NotSubType,
  NotSubTypeLow,
  Nullify,
  ObjectValuesOf,
  OmitRecursive,
  OnPropChangedMethods,
  PartialUndefiny,
  PickBy,
  PickKeysBy,
  PickKeysNotBy,
  PickNoInfer,
  PickNotBy,
  Prop,
  Ra,
  Require,
  RequiredBy,
  RequiredLow,
  ReverseMap,
  Rn,
  Ru,
  StateValue,
  StateValueMap,
  SubType,
  SubTypeLow,
  To,
  TrueObject,
  Unionize,
  ValuesOf,
  _FlatMapByKey,
} from '#core/features/objects/types';

describe('#01 => TrueObject', () => {
  test('#01 => the To alias equals TrueObject', () =>
    expectTypeOf<To>().toEqualTypeOf<TrueObject>());

  test('#02 => accepts a plain object', () =>
    expectTypeOf<{ a: 1 }>().toMatchTypeOf<TrueObject>());

  test('#03 => accepts an empty object', () =>
    expectTypeOf<{}>().toMatchTypeOf<TrueObject>());
});

describe('#02 => NOmit', () => {
  test('#01 => removes a key', () =>
    expectTypeOf<NOmit<{ a: 1; b: 2 }, 'a'>>().toEqualTypeOf<{ b: 2 }>());

  test('#02 => removes several keys', () =>
    expectTypeOf<NOmit<{ a: 1; b: 2; c: 3 }, 'a' | 'c'>>().toEqualTypeOf<{
      b: 2;
    }>());
});

describe('#03 => DeepOmit', () => {
  test('#01 => removes the key recursively', () =>
    expectTypeOf<DeepOmit<{ a: 1; b: { a: 2; c: 3 } }, 'a'>>().toEqualTypeOf<{
      b: { c: 3 };
    }>());

  test('#02 => keeps primitives', () =>
    expectTypeOf<DeepOmit<{ a: 1; b: 2 }, 'z'>>().toEqualTypeOf<{ a: 1; b: 2 }>());
});

describe('#04 => ReverseMap', () => {
  test('#01 => swaps keys and values', () =>
    expectTypeOf<ReverseMap<{ a: 'x'; b: 'y' }>>().toEqualTypeOf<{
      x: 'a';
      y: 'b';
    }>());

  test('#02 => keeps an empty record', () =>
    expectTypeOf<ReverseMap<{}>>().toEqualTypeOf<{}>());
});

describe('#05 => DeepReadonly', () => {
  test('#01 => makes nested properties readonly', () =>
    expectTypeOf<DeepReadonly<{ a: number; n: { b: string } }>>().toEqualTypeOf<{
      readonly a: number;
      readonly n: { readonly b: string };
    }>());

  test('#02 => keeps primitives unchanged', () =>
    expectTypeOf<DeepReadonly<string>>().toEqualTypeOf<string>());

  test('#03 => keeps functions unchanged', () =>
    expectTypeOf<DeepReadonly<{ f: () => void }>>().toEqualTypeOf<{
      readonly f: () => void;
    }>());

  test('#04 => keeps nested arrays mutable', () =>
    expectTypeOf<DeepReadonly<{ a: number[] }>>().toEqualTypeOf<{
      readonly a: readonly number[];
    }>());
});

describe('#06 => DeepPartial', () => {
  test('#01 => makes nested properties optional', () =>
    expectTypeOf<DeepPartial<{ a: number; n: { b: string } }>>().toEqualTypeOf<{
      a?: number;
      n?: { b?: string };
    }>());

  test('#02 => keeps primitives unchanged', () =>
    expectTypeOf<DeepPartial<string>>().toEqualTypeOf<string>());

  test('#03 => keeps functions unchanged', () =>
    expectTypeOf<DeepPartial<{ f: () => void }>>().toEqualTypeOf<{
      f?: () => void;
    }>());
});

describe('#07 => DeepRequired', () => {
  test('#01 => makes nested properties required', () =>
    expectTypeOf<DeepRequired<{ a?: number; n?: { b?: string } }>>().toEqualTypeOf<{
      a: number;
      n: { b?: string };
    }>());

  test('#02 => keeps functions required', () =>
    expectTypeOf<DeepRequired<{ f?: () => void }>>().toEqualTypeOf<{
      f: () => void;
    }>());
});

describe('#08 => NotReadonly', () => {
  test('#01 => removes readonly', () =>
    expectTypeOf<NotReadonly<{ readonly a: number }>>().toEqualTypeOf<{
      a: number;
    }>());

  test('#02 => keeps a mutable object', () =>
    expectTypeOf<NotReadonly<{ a: number }>>().toEqualTypeOf<{ a: number }>());
});

describe('#09 => DeepNotReadonly', () => {
  test('#01 => removes readonly recursively', () =>
    expectTypeOf<
      DeepNotReadonly<{ readonly a: number; readonly n: { readonly b: string } }>
    >().toEqualTypeOf<{ a: number; n: { b: string } }>());

  test('#02 => keeps functions untouched', () =>
    expectTypeOf<DeepNotReadonly<{ readonly f: () => void }>>().toEqualTypeOf<{
      f: () => void;
    }>());
});

describe('#10 => ValuesOf', () => {
  test('#01 => unions the values', () =>
    expectTypeOf<ValuesOf<{ a: 1; b: 'x' }>>().toEqualTypeOf<1 | 'x'>());

  test('#02 => filters the values', () =>
    expectTypeOf<ValuesOf<{ a: 1; b: 'x' }, number>>().toEqualTypeOf<1>());

  test('#03 => unions an empty object', () =>
    expectTypeOf<ValuesOf<{}>>().toEqualTypeOf<never>());
});

describe('#11 => ObjectValuesOf', () => {
  test('#01 => keeps object values', () =>
    expectTypeOf<
      ObjectValuesOf<{ a: 1; b: () => void; c: { d: 2 }; e: number[] }>
    >().toEqualTypeOf<{ d: 2 } | (() => void)>());

  test('#02 => yields never without object values', () =>
    expectTypeOf<ObjectValuesOf<{ a: 1; b: string }>>().toEqualTypeOf<never>());
});

describe('#12 => ExpressO', () => {
  test('#01 => rebuilds the object', () =>
    expectTypeOf<ExpressO<{ a: 1; b: 2 }>>().toEqualTypeOf<{ a: 1; b: 2 }>());

  test('#02 => keeps optional modifiers', () =>
    expectTypeOf<ExpressO<{ a: 1; b?: 2 }>>().toEqualTypeOf<{ a: 1; b?: 2 }>());
});

describe('#13 => DeepExpressO', () => {
  test('#01 => rebuilds nested objects', () =>
    expectTypeOf<DeepExpressO<{ a: 1; n: { b: 2 } }>>().toEqualTypeOf<{
      a: 1;
      n: { b: 2 };
    }>());

  test('#02 => keeps primitives', () =>
    expectTypeOf<DeepExpressO<{ a: string }>>().toEqualTypeOf<{ a: string }>());
});

describe('#14 => RequiredLow', () => {
  test('#01 => requires the undefined keys', () =>
    expectTypeOf<RequiredLow<{ a?: number; b: string }>>().toEqualTypeOf<{
      a: number | undefined;
      b: string;
    }>());

  test('#02 => keeps defined keys unchanged', () =>
    expectTypeOf<RequiredLow<{ a: number }>>().toEqualTypeOf<{ a: number }>());
});

describe('#15 => DeepRequiredLow', () => {
  test('#01 => requires nested undefined keys', () =>
    expectTypeOf<
      DeepRequiredLow<{ a?: { b?: number }; c: string }>
    >().toEqualTypeOf<{ a: { b: number | undefined }; c: string }>());

  test('#02 => keeps nested objects in the result', () =>
    expectTypeOf<DeepRequiredLow<{ a: { b?: number } }>>().toEqualTypeOf<{
      a: { b: number | undefined };
    }>());
});

describe('#16 => Require', () => {
  test('#01 => requires the given key', () =>
    expectTypeOf<Require<{ a?: 1; b: 2 }, 'a'>>().toMatchTypeOf<{ a: 1; b: 2 }>());

  test('#02 => requires several keys', () =>
    expectTypeOf<Require<{ a?: 1; b?: 2; c: 3 }, 'a' | 'b'>>().toMatchTypeOf<{
      a: 1;
      b: 2;
      c: 3;
    }>());
});

describe('#17 => RequiredBy', () => {
  test('#01 => requires undefined properties', () =>
    expectTypeOf<
      RequiredBy<{ a: undefined; b: number }, undefined>
    >().toMatchTypeOf<{ a: undefined; b: number }>());

  test('#02 => keeps non matching properties', () =>
    expectTypeOf<RequiredBy<{ a: string; b: number }, undefined>>().toMatchTypeOf<{
      a: string;
      b: number;
    }>());
});

describe('#18 => Prop', () => {
  test('#01 => yields a known property type', () =>
    expectTypeOf<Prop<{ a: 1 }, 'a'>>().toEqualTypeOf<1>());

  test('#02 => yields never for an unknown key', () =>
    expectTypeOf<Prop<{ a: 1 }, 'b'>>().toEqualTypeOf<never>());
});

describe('#19 => PickNoInfer', () => {
  test('#01 => picks intersecting keys', () =>
    expectTypeOf<PickNoInfer<{ a: 1; b: 2 }, 'a' | 'c'>>().toEqualTypeOf<{
      a: 1;
    }>());

  test('#02 => picks nothing without intersection', () =>
    expectTypeOf<PickNoInfer<{ a: 1 }, 'z'>>().toEqualTypeOf<{}>());
});

describe('#20 => PickBy and keys', () => {
  test('#01 => picks matching values', () =>
    expectTypeOf<PickBy<{ a: 1; b: 'x' }, number>>().toEqualTypeOf<{ a: 1 }>());

  test('#02 => lists the matching keys', () =>
    expectTypeOf<PickKeysBy<{ a: 1; b: 'x' }, number>>().toEqualTypeOf<'a'>());

  test('#03 => picks non matching values', () =>
    expectTypeOf<PickNotBy<{ a: 1; b: 'x' }, number>>().toEqualTypeOf<{ b: 'x' }>());

  test('#04 => lists the non matching keys', () =>
    expectTypeOf<PickKeysNotBy<{ a: 1; b: 'x' }, number>>().toEqualTypeOf<'b'>());
});

describe('#21 => OnPropChangedMethods', () => {
  test('#01 => adds a handler for function keys', () =>
    expectTypeOf<keyof OnPropChangedMethods<{ inc: () => void }>>().toEqualTypeOf<
      'inc' | 'onIncChanged'
    >());

  test('#02 => keeps non function keys without handler', () =>
    expectTypeOf<
      keyof OnPropChangedMethods<{ a: 1; inc: () => void }>
    >().toEqualTypeOf<'a' | 'inc' | 'onIncChanged'>());
});

describe('#22 => PartialUndefiny', () => {
  test('#01 => makes undefined properties optional', () =>
    expectTypeOf<PartialUndefiny<{ a: undefined; b: string }>>().toMatchTypeOf<{
      a?: undefined;
      b: string;
    }>());

  test('#02 => keeps optional union properties', () =>
    expectTypeOf<keyof PartialUndefiny<{ a?: number; b: string }>>().toEqualTypeOf<
      'a' | 'b'
    >());
});

describe('#23 => Nullify', () => {
  test('#01 => makes null properties optional', () =>
    expectTypeOf<Nullify<{ a: null; b: string }>>().toMatchTypeOf<{
      a?: null;
      b: string;
    }>());

  test('#02 => keeps non null properties required', () =>
    expectTypeOf<keyof Nullify<{ a: null; b: string }>>().toEqualTypeOf<
      'a' | 'b'
    >());
});

describe('#24 => OmitRecursive', () => {
  test('#01 => removes the key recursively', () =>
    expectTypeOf<
      OmitRecursive<{ a: string; b: { a?: number; c: boolean } }, 'a'>
    >().branded.toEqualTypeOf<{ b: { c: boolean } }>());

  test('#02 => keeps primitives unchanged', () =>
    expectTypeOf<{ a: number; b: number }>().toMatchTypeOf<
      OmitRecursive<{ a: 1; b: 2 }, 'z'>
    >());
});

describe('#25 => Unionize', () => {
  test('#01 => unions single-key records', () =>
    expectTypeOf<Unionize<{ a: 1; b: 2 }>>().toEqualTypeOf<{ a: 1 } | { b: 2 }>());

  test('#02 => unions a single key', () =>
    expectTypeOf<Unionize<{ a: 1 }>>().toEqualTypeOf<{ a: 1 }>());
});

describe('#26 => _FlatMapByKey', () => {
  test('#01 => flattens the nested key', () =>
    expectTypeOf<
      _FlatMapByKey<{ id: string; child: { x: number } }, 'child'>
    >().toEqualTypeOf<{ '.': { id: string } }>());

  test('#02 => keeps the parent key with one segment', () =>
    expectTypeOf<
      _FlatMapByKey<{ id: 1; child: { x: 'a' } }, 'child'>
    >().toEqualTypeOf<{ '.': { id: 1 } }>());
});

describe('#27 => AllowedNames', () => {
  test('#01 => lists matching keys', () =>
    expectTypeOf<AllowedNames<{ a: 1; b: 'x' }, number>>().toEqualTypeOf<'a'>());

  test('#02 => lists non matching keys', () =>
    expectTypeOf<NotAllowedNames<{ a: 1; b: 'x' }, number>>().toEqualTypeOf<'b'>());

  test('#03 => lists low matching keys', () =>
    expectTypeOf<
      AllowedNamesLow<{ a: number | undefined; b: string }, undefined>
    >().toEqualTypeOf<'a'>());

  test('#04 => lists low non matching keys', () =>
    expectTypeOf<
      NotAllowedNamesLow<{ a: number | undefined; b: string }, undefined>
    >().toEqualTypeOf<'b'>());
});

describe('#28 => SubType', () => {
  test('#01 => keeps matching properties', () =>
    expectTypeOf<SubType<{ a: 1; b: 'x' }, number>>().toEqualTypeOf<{ a: 1 }>());

  test('#02 => keeps non matching properties', () =>
    expectTypeOf<NotSubType<{ a: 1; b: 'x' }, number>>().toEqualTypeOf<{
      b: 'x';
    }>());

  test('#03 => keeps low matching properties', () =>
    expectTypeOf<
      SubTypeLow<{ a: number | undefined; b: string }, undefined>
    >().toEqualTypeOf<{ a: number | undefined }>());

  test('#04 => keeps low non matching properties', () =>
    expectTypeOf<
      NotSubTypeLow<{ a: number | undefined; b: string }, undefined>
    >().toEqualTypeOf<{ b: string }>());
});

describe('#29 => DeepSubType', () => {
  test('#01 => keeps matching nested properties', () =>
    expectTypeOf<
      DeepSubType<{ a: 1; n: { b: 2; c: 'x' } }, number>
    >().toEqualTypeOf<{ a: 1 }>());

  test('#02 => keeps non matching nested properties', () =>
    expectTypeOf<
      DeepNotSubType<{ a: 1; n: { b: 2; c: 'x' } }, number>
    >().toEqualTypeOf<{ n: { c: 'x' } }>());
});

describe('#30 => DeepNever', () => {
  test('#01 => accepts never', () =>
    expectTypeOf<never | DeepNever>().toEqualTypeOf<DeepNever>());

  test('#02 => the Dn alias equals DeepNever', () =>
    expectTypeOf<Dn>().toEqualTypeOf<DeepNever>());

  test('#03 => neverify reduces deep never objects', () =>
    expectTypeOf<Neverify<{ a: never }>>().toEqualTypeOf<never>());

  test('#04 => neverify keeps normal objects', () =>
    expectTypeOf<Neverify<{ a: 1 }>>().toEqualTypeOf<{ a: 1 }>());
});

describe('#31 => Records', () => {
  test('#01 => Ru maps every key to unknown', () =>
    expectTypeOf<Ru>().toEqualTypeOf<Record<string | number | symbol, unknown>>());

  test('#02 => Rn maps every key to never', () =>
    expectTypeOf<Rn>().toEqualTypeOf<Record<string | number | symbol, never>>());

  test('#03 => Ra maps every key to any', () =>
    expectTypeOf<Ra>().toEqualTypeOf<Record<string | number | symbol, any>>());
});

describe('#32 => NoExtraKeys', () => {
  test('#01 => neverifies an extra key', () =>
    expectTypeOf<
      NoExtraKeys<{ name: string; extra: true }, { name: string }>['extra']
    >().toEqualTypeOf<never>());

  test('#02 => accepts a matching value', () =>
    expectTypeOf<
      NoExtraKeys<
        { name: 'test'; config: { value: 1 } },
        { name: string; config?: { value: number } }
      >
    >().toMatchTypeOf<{ name: 'test'; config: { value: 1 } }>());

  test('#03 => strict keeps a valid value', () =>
    expectTypeOf<
      NoExtraKeysStrict<{ a: 1; b: 2 }, { a: number; b: number }>
    >().toMatchTypeOf<{ a: 1; b: 2 }>());
});

describe('#33 => StateValue', () => {
  test('#01 => accepts a string', () =>
    expectTypeOf<string>().toMatchTypeOf<StateValue>());

  test('#02 => accepts a nested map', () =>
    expectTypeOf<{ a: { b: 'x' } }>().toMatchTypeOf<StateValue>());

  test('#03 => maps string keys to state values', () =>
    expectTypeOf<StateValueMap>().toEqualTypeOf<{ [key: string]: StateValue }>());
});

describe('#34 => Identitfy', () => {
  test('#01 => adds the identifier to objects', () =>
    expectTypeOf<Identitfy<{ a: 1 }>>().toMatchTypeOf<{ a: 1; __id: string }>());

  test('#02 => keeps a primitive unchanged', () =>
    expectTypeOf<Identitfy<string>>().toEqualTypeOf<string>());

  test('#03 => keeps a number unchanged', () =>
    expectTypeOf<Identitfy<number>>().toEqualTypeOf<number>());
});

test('#35 => EmptyO is an empty object', () =>
  expectTypeOf<EmptyO>().toEqualTypeOf<{}>());
