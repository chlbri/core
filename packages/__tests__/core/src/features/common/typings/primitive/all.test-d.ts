import type {
  Primitive,
  PrimitiveObject,
} from '@bemedev/core/lib/features/common/types';
import * as _typings from '@bemedev/core/lib/globals/typings';

const fn = _typings.common.primitive;
const object = _typings.common.primitive.object;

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
