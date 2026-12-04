import ru from '#core/features/objects/typings/ru';
import type { Ru } from '#types';

describe('#01 => typings ru', () => {
  test('#01 => yields an open record', () =>
    expectTypeOf(ru({ a: 1 })).toEqualTypeOf<Ru>());

  test('#02 => exposes the open record type', () =>
    expectTypeOf(ru.type).toEqualTypeOf<Ru>());

  test('#03 => recognizes a record', () =>
    expectTypeOf(ru.is({ a: 1 })).toEqualTypeOf<true>());

  test('#04 => forceCast yields the open record', () =>
    expectTypeOf(ru.forceCast(1)).toEqualTypeOf<Ru>());

  test('#05 => dynamic keeps the subtype', () =>
    expectTypeOf(ru.dynamic<Ru>({ a: 1 })).toEqualTypeOf<Ru>());
});
