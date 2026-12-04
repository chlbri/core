import type { PrimitiveObject } from '@bemedev/core/lib/features/common/types';
import * as _castings from '@bemedev/core/lib/globals/castings';

const fn = _castings.common.primitive.object;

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
