import * as _typings from '@bemedev/core/lib/globals/typings';

const forceCast = _typings.booleans.forceCast;

describe('#01 => forceCast', () => {
  test('#01 => matches the expected signature', () =>
    expectTypeOf(forceCast).toEqualTypeOf<<T extends boolean>(_: unknown) => T>());
  test('#02 => casts to true', () =>
    expectTypeOf(forceCast<true>(0)).toEqualTypeOf<true>());
  test('#03 => casts to false', () =>
    expectTypeOf(forceCast<false>('x')).toEqualTypeOf<false>());
  test('#04 => casts to boolean', () =>
    expectTypeOf(forceCast<boolean>(null)).toEqualTypeOf<boolean>());
});
