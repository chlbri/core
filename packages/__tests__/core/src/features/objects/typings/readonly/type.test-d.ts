import type_ from '#core/features/objects/typings/readonly/type';

describe('#01 => typings readonly type', () => {
  test('#01 => yields a readonly object', () =>
    expectTypeOf(type_()).toEqualTypeOf<Readonly<object>>());

  test('#02 => is assignable to the readonly object', () =>
    expectTypeOf(type_()).toMatchTypeOf<object>());
});
