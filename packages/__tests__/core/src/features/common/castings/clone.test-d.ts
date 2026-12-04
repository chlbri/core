import fn from '#core/features/common/castings/clone';

describe('#01 => clone cast', () => {
  test('#01 => keeps an object type', () =>
    expectTypeOf(fn({ a: 1 })).toEqualTypeOf<{ a: number }>());

  test('#02 => keeps a nested object type', () =>
    expectTypeOf(fn({ a: { b: 'x' } })).toEqualTypeOf<{ a: { b: string } }>());

  test('#03 => keeps an array property type', () =>
    expectTypeOf(fn({ a: [1, 2] })).toEqualTypeOf<{ a: number[] }>());

  test('#04 => keeps a primitive literal', () =>
    expectTypeOf(fn(1)).toEqualTypeOf<1>());
});
