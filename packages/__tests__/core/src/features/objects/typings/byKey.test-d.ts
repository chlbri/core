import byKey from '#core/features/objects/typings/byKey';

describe('#01 => typings byKey', () => {
  test('#01 => yields a number', () =>
    expectTypeOf(byKey({ a: 1, b: 'x' }, 'a')).toEqualTypeOf<number>());

  test('#02 => yields a string', () =>
    expectTypeOf(byKey({ a: 1, b: 'x' }, 'b')).toEqualTypeOf<string>());

  test('#03 => yields a literal with explicit types', () =>
    expectTypeOf(byKey<{ a: 1; b: 2 }, 'a'>()).toEqualTypeOf<1>());

  test('#04 => yields the nested object type', () =>
    expectTypeOf(byKey<{ a: { b: 2 } }, 'a'>()).toEqualTypeOf<{ b: 2 }>());
});
