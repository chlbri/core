import fn from '#core/features/common/castings/primitive/all';
import type { Primitive, PrimitiveObject } from '#core/features/common/types';

describe('#01 => primitive all', () => {
  test('#01 => main yields Primitive', () =>
    expectTypeOf(fn('a')).toEqualTypeOf<Primitive>());

  test('#02 => is narrows to Primitive', () =>
    expectTypeOf(fn.is).toEqualTypeOf<(value?: unknown) => value is Primitive>());

  test('#03 => object yields PrimitiveObject', () =>
    expectTypeOf(fn.object({ a: 1 })).toEqualTypeOf<PrimitiveObject>());

  test('#04 => object.is narrows to PrimitiveObject', () =>
    expectTypeOf(fn.object.is).toEqualTypeOf<
      (object?: unknown) => object is PrimitiveObject
    >());
});
