import fn from '#core/features/common/castings/primitive/is';
import type { Primitive } from '#core/features/common/types';

describe('#01 => is primitive', () => {
  test('#01 => is a Primitive guard', () =>
    expectTypeOf(fn).toEqualTypeOf<(value?: unknown) => value is Primitive>());

  test('#02 => returns a boolean', () =>
    expectTypeOf(fn('a')).toEqualTypeOf<boolean>());
});
