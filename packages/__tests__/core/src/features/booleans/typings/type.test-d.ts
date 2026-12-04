import booleanType from '#core/features/booleans/typings/type';

describe('#01 => type', () => {
  test('#01 => is boolean', () =>
    expectTypeOf(booleanType).toEqualTypeOf<boolean>());
  test('#02 => is not the literal true', () =>
    expectTypeOf(booleanType).not.toEqualTypeOf<true>());
});
