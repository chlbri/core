import type {
  KeyTypes,
  PrimitiveObjectMap,
  Ra,
  Rn,
  Ru,
  To,
} from '@bemedev/core/lib/globals/types';
import * as _typings from '@bemedev/core/lib/globals/typings';

const typings = _typings.objects;

describe('#01 => typings aggregate', () => {
  test('#01 => yields an object', () =>
    expectTypeOf(typings({ a: 1 })).toEqualTypeOf<object>());

  test('#02 => forceCast yields an object', () =>
    expectTypeOf(typings.forceCast(1)).toEqualTypeOf<object>());

  test('#03 => dynamic keeps a subtype', () =>
    expectTypeOf(typings.dynamic<object>({})).toEqualTypeOf<object>());

  test('#04 => is yields true', () =>
    expectTypeOf(typings.is({ a: 1 })).toEqualTypeOf<true>());

  test('#05 => type yields an object', () =>
    expectTypeOf(typings.type).toEqualTypeOf<object>());

  test('#06 => trueObject yields a true object', () =>
    expectTypeOf(typings.trueObject({ a: 1 })).toEqualTypeOf<To>());

  test('#07 => keys yields the key array', () =>
    expectTypeOf(typings.keys({ a: 1, b: 2 })).toEqualTypeOf<('a' | 'b')[]>());

  test('#08 => keys.union yields the key union', () =>
    expectTypeOf(typings.keys.union({ a: 1, b: 2 })).toEqualTypeOf<'a' | 'b'>());

  test('#09 => values yields the value array', () =>
    expectTypeOf(typings.values({ a: 1, b: 'x' })).toEqualTypeOf<
      (number | string)[]
    >());

  test('#10 => values.union yields the value union', () =>
    expectTypeOf(typings.values.union({ a: 1, b: 'x' })).toEqualTypeOf<
      number | string
    >());

  test('#11 => entries yields the entry array', () =>
    expectTypeOf(typings.entries({ a: 1 })).toEqualTypeOf<['a', number][]>());

  test('#12 => byKey yields a property type', () =>
    expectTypeOf(typings.byKey({ a: 1 }, 'a')).toEqualTypeOf<number>());

  test('#13 => keyTypes exposes the key description', () =>
    expectTypeOf(typings.keyTypes().type).toEqualTypeOf<KeyTypes>());

  test('#14 => hasKeys yields true', () =>
    expectTypeOf(typings.hasKeys({ a: 1 }, 'a')).toEqualTypeOf<true>());

  test('#15 => omit removes a key', () =>
    expectTypeOf(typings.omit({ a: 1, b: 2 }, 'a')).toEqualTypeOf<{ b: number }>());

  test('#16 => pick keeps a key', () =>
    expectTypeOf(typings.pick({ a: 1, b: 2 }, 'a')).toEqualTypeOf<{ a: number }>());

  test('#17 => reverse swaps keys and values', () =>
    expectTypeOf(typings.reverse<{ a: 'x' }>({ a: 'x' })).toEqualTypeOf<{
      x: 'a';
    }>());

  test('#18 => readonly makes properties readonly', () =>
    expectTypeOf(typings.readonly({ a: 1 })).toEqualTypeOf<{
      readonly a: number;
    }>());

  test('#19 => freeze makes properties readonly', () =>
    expectTypeOf(typings.freeze({ a: 1 })).toEqualTypeOf<{ readonly a: number }>());

  test('#20 => require intersects two objects', () =>
    expectTypeOf(typings.require({ a: 1 }, { b: 2 })).toMatchTypeOf<{
      a: number;
      b: number;
    }>());

  test('#21 => ru yields an open record', () =>
    expectTypeOf(typings.ru({ a: 1 })).toEqualTypeOf<Ru>());

  test('#22 => rn yields a never record', () =>
    expectTypeOf(typings.rn({} as Rn)).toEqualTypeOf<Rn>());

  test('#23 => ra yields a permissive record', () =>
    expectTypeOf(typings.ra({ a: 1 })).toEqualTypeOf<Ra>());

  test('#24 => primitive yields a primitive object map', () =>
    expectTypeOf(typings.primitive({ a: 1 })).toEqualTypeOf<PrimitiveObjectMap>());

  test('#25 => noExtra returns a validating function', () =>
    expectTypeOf(typings.noExtra({ a: 1 })({ a: 1 })).toEqualTypeOf<{
      a: number;
    }>());

  test('#26 => readonly.type yields a readonly object', () =>
    expectTypeOf(typings.readonly.type).toEqualTypeOf<() => Readonly<object>>());

  test('#27 => freeze.deep yields a deep readonly object', () =>
    expectTypeOf(typings.freeze.deep({ a: { b: 1 } })).toEqualTypeOf<{
      readonly a: { readonly b: number };
    }>());

  test('#28 => require.strict requires the given keys', () =>
    expectTypeOf(
      typings.require.strict<{ a?: 1 }, { a: 1 }>({}, { a: 1 }),
    ).toMatchTypeOf<{ a: 1 }>());
});
