import fn from '#core/features/common/castings/primitive/object/all';
import type { PrimitiveObject } from '#core/features/common/types';

describe('#01 => primitive object all', () => {
  test('#01 => main yields PrimitiveObject', () =>
    expectTypeOf(fn({ a: 1 })).toEqualTypeOf<PrimitiveObject>());

  test('#02 => is narrows to PrimitiveObject', () =>
    expectTypeOf(fn.is).toEqualTypeOf<
      (object?: unknown) => object is PrimitiveObject
    >());

  test('#03 => matches the primitives union', () =>
    expectTypeOf<number>().toMatchTypeOf<PrimitiveObject>());
});
