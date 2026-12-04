import not from '#core/features/objects/typings/readonly/not/index';

describe('#01 => typings readonly not', () => {
  test('#01 => removes readonly', () =>
    expectTypeOf(not<{ readonly a: 1 }>({ a: 1 })).toEqualTypeOf<{ a: 1 }>());

  test('#02 => keeps a mutable object', () =>
    expectTypeOf(not({ a: 1 })).toEqualTypeOf<{ a: 1 }>());

  test('#03 => is shallow', () =>
    expectTypeOf(
      not<{ readonly a: { readonly b: 1 } }>({ a: { b: 1 } }),
    ).toEqualTypeOf<{ a: { readonly b: 1 } }>());
});
