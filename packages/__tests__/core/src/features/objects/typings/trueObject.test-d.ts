import type { To } from '@bemedev/core/lib/globals/types';
import * as _typings from '@bemedev/core/lib/globals/typings';

const trueObject = _typings.objects.trueObject;

describe('#01 => typings trueObject', () => {
  test('#01 => yields a true object', () =>
    expectTypeOf(trueObject({ a: 1 })).toEqualTypeOf<To>());

  test('#02 => exposes the true object type', () =>
    expectTypeOf(trueObject.type).toEqualTypeOf<To>());

  test('#03 => recognizes a plain object', () =>
    expectTypeOf(trueObject.is({ a: 1 })).toEqualTypeOf<true>());

  test('#04 => forceCast yields the true object', () =>
    expectTypeOf(trueObject.forceCast(1)).toEqualTypeOf<To>());

  test('#05 => dynamic keeps the subtype', () =>
    expectTypeOf(trueObject.dynamic<To>({ a: 1 })).toEqualTypeOf<To>());
});
