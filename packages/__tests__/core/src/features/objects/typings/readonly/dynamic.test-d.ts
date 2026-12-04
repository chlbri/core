import dynamic from '#core/features/objects/typings/readonly/dynamic';

describe('#01 => typings readonly dynamic', () => {
  test('#01 => keeps the inferred type', () =>
    expectTypeOf(dynamic({ a: 1 })).toEqualTypeOf<{ a: number }>());

  test('#02 => keeps a readonly type', () =>
    expectTypeOf(dynamic<{ readonly a: 1 }>({ a: 1 })).toEqualTypeOf<{
      readonly a: 1;
    }>());

  test('#03 => keeps a nested type', () =>
    expectTypeOf(dynamic({ a: { b: 1 } })).toEqualTypeOf<{ a: { b: number } }>());
});
