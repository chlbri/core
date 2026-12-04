import type {
  Primitive,
  PrimitiveObject,
} from '@bemedev/core/lib/features/common/types';
import * as _castings from '@bemedev/core/lib/globals/castings';

const fn = _castings.common.primitive;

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
