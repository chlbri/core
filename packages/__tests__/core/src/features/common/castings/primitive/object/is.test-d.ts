import fn from '#core/features/common/castings/primitive/object/is';
import type { PrimitiveObject } from '#core/features/common/types';

describe('#01 => is primitive object', () => {
  test('#01 => is a PrimitiveObject guard', () =>
    expectTypeOf(fn).toEqualTypeOf<
      (object?: unknown) => object is PrimitiveObject
    >());

  test('#02 => returns a boolean', () =>
    expectTypeOf(fn({ a: 1 })).toEqualTypeOf<boolean>());
});
