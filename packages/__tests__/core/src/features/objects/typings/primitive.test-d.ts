import type { PrimitiveObjectMap } from '@bemedev/core/lib/globals/types';
import * as _typings from '@bemedev/core/lib/globals/typings';

const primitive = _typings.objects.primitive;

describe('#01 => typings primitive', () => {
  test('#01 => yields a primitive object map', () =>
    expectTypeOf(primitive({ a: 1 })).toEqualTypeOf<PrimitiveObjectMap>());

  test('#02 => exposes the primitive object map type', () =>
    expectTypeOf(primitive.type).toEqualTypeOf<PrimitiveObjectMap>());

  test('#03 => recognizes a primitive object', () =>
    expectTypeOf(primitive.is({ a: 1 })).toEqualTypeOf<true>());

  test('#04 => rejects a function value', () =>
    expectTypeOf(primitive.is({ a: () => 1 })).toEqualTypeOf<false>());

  test('#05 => forceCast yields the primitive object map', () =>
    expectTypeOf(primitive.forceCast(1)).toEqualTypeOf<PrimitiveObjectMap>());

  test('#06 => dynamic keeps the subtype', () =>
    expectTypeOf(
      primitive.dynamic<PrimitiveObjectMap>({ a: 1 }),
    ).toEqualTypeOf<PrimitiveObjectMap>());
});
