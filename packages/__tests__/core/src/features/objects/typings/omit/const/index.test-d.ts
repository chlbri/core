import omit from '#core/features/objects/typings/omit/const/index';

describe('#01 => typings omit const', () => {
  test('#01 => removes a literal key', () =>
    expectTypeOf(omit({ a: 1, b: 2 }, 'a')).toEqualTypeOf<{ readonly b: 2 }>());

  test('#02 => keeps a literal copy without keys', () =>
    expectTypeOf(omit({ a: 1 } as const)).toEqualTypeOf<{ readonly a: 1 }>());

  test('#03 => removes multiple literal keys', () =>
    expectTypeOf(omit({ a: 1, b: 2, c: 3 } as const, 'a', 'c')).toEqualTypeOf<{
      readonly b: 2;
    }>());
});
