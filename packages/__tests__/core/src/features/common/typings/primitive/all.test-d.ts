import type { Primitive, PrimitiveObject } from '#core/features/common/types';
import fn from '#core/features/common/typings/primitive/all';
import object from '#core/features/common/typings/primitive/object';

describe('#01 => typings primitive all', () => {
  test('#01 => main yields Primitive', () =>
    expectTypeOf(fn('a')).toEqualTypeOf<Primitive>());

  test('#02 => is accepts null', () =>
    expectTypeOf(fn.is(null)).toEqualTypeOf<true>());

  test('#03 => object matches the standalone helper', () =>
    expectTypeOf(fn.object).toEqualTypeOf<typeof object>());

  test('#04 => object yields PrimitiveObject', () =>
    expectTypeOf(fn.object({ a: 1 })).toEqualTypeOf<PrimitiveObject>());

  test('#05 => object.is accepts an array', () =>
    expectTypeOf(fn.object.is([1])).toEqualTypeOf<true>());

  test('#06 => type is Primitive', () =>
    expectTypeOf(fn.type).toEqualTypeOf<Primitive>());
});
