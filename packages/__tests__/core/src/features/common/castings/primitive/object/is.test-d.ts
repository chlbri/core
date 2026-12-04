import type { PrimitiveObject } from '@bemedev/core/lib/features/common/types';
import * as _castings from '@bemedev/core/lib/globals/castings';

const fn = _castings.common.primitive.object.is;

describe('#01 => is primitive object', () => {
  test('#01 => is a PrimitiveObject guard', () =>
    expectTypeOf(fn).toEqualTypeOf<
      (object?: unknown) => object is PrimitiveObject
    >());

  test('#02 => returns a boolean', () =>
    expectTypeOf(fn({ a: 1 })).toEqualTypeOf<boolean>());
});
