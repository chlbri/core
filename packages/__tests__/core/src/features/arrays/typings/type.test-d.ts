import type_ from '#core/features/arrays/typings/type';

describe('#01 => typings type', () => {
  test('#01 => is the unknown array type', () =>
    expectTypeOf(type_).toEqualTypeOf<unknown[]>());

  test('#02 => equals a mutable unknown array', () =>
    expectTypeOf<typeof type_>().toEqualTypeOf<Array<unknown>>());
});
