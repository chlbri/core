import type { Rn } from '@bemedev/core/lib/globals/types';
import * as _typings from '@bemedev/core/lib/globals/typings';

const rn = _typings.objects.rn;

describe('#01 => typings rn', () => {
  test('#01 => yields a never record', () =>
    expectTypeOf(rn({ a: 1 } as never)).toEqualTypeOf<Rn>());

  test('#02 => exposes the never record type', () =>
    expectTypeOf(rn.type).toEqualTypeOf<Rn>());

  test('#03 => recognizes a never record', () =>
    expectTypeOf(rn.is({} as Rn)).toEqualTypeOf<true>());

  test('#04 => forceCast yields the never record', () =>
    expectTypeOf(rn.forceCast(1)).toEqualTypeOf<Rn>());

  test('#05 => dynamic keeps the subtype', () =>
    expectTypeOf(rn.dynamic<Rn>({} as Rn)).toEqualTypeOf<Rn>());
});
