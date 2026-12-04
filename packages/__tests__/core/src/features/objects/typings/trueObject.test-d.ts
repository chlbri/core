import trueObject from '#core/features/objects/typings/trueObject';
import type { To } from '#types';

describe('#01 => typings trueObject', () => {
  test('#01 => yields a true object', () =>
    expectTypeOf(trueObject({ a: 1 })).toEqualTypeOf<To>());

  test('#02 => exposes the true object type', () =>
    expectTypeOf(trueObject.type).toEqualTypeOf<To>());

  test('#03 => recognizes a plain object', () =>
    expectTypeOf(trueObject.is({ a: 1 })).toEqualTypeOf<true>());

  test('#04 => forceCast yields the true object', () =>
    expectTypeOf(trueObject.forceCast(1)).toEqualTypeOf<To>());

  test('#05 => dynamic keeps the subtype', () =>
    expectTypeOf(trueObject.dynamic<To>({ a: 1 })).toEqualTypeOf<To>());
});
