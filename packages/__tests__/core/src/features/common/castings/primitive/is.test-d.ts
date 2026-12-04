import type { Primitive } from '@bemedev/core/lib/features/common/types';
import * as _castings from '@bemedev/core/lib/globals/castings';

const fn = _castings.common.primitive.is;

describe('#01 => is primitive', () => {
  test('#01 => is a Primitive guard', () =>
    expectTypeOf(fn).toEqualTypeOf<(value?: unknown) => value is Primitive>());

  test('#02 => returns a boolean', () =>
    expectTypeOf(fn('a')).toEqualTypeOf<boolean>());
});
