import type { Ra } from '@bemedev/core/lib/globals/types';
import * as _typings from '@bemedev/core/lib/globals/typings';

const ra = _typings.objects.ra;

describe('#01 => typings ra', () => {
  test('#01 => yields a permissive record', () =>
    expectTypeOf(ra({ a: 1 })).toEqualTypeOf<Ra>());

  test('#02 => exposes the permissive record type', () =>
    expectTypeOf(ra.type).toEqualTypeOf<Ra>());

  test('#03 => recognizes a record', () =>
    expectTypeOf(ra.is({ a: 1 })).toEqualTypeOf<true>());

  test('#04 => forceCast yields the permissive record', () =>
    expectTypeOf(ra.forceCast(1)).toEqualTypeOf<Ra>());

  test('#05 => dynamic keeps the subtype', () =>
    expectTypeOf(ra.dynamic<Ra>({ a: 1 })).toEqualTypeOf<Ra>());
});
