import pick from '#core/features/objects/typings/pick/all';

describe('#01 => typings pick aggregate', () => {
  describe('#01 => callable', () => {
    test('#01 => keeps a key', () =>
      expectTypeOf(pick({ a: 1, b: 2 }, 'a')).toEqualTypeOf<{ a: number }>());

    test('#02 => keeps nothing without keys', () =>
      expectTypeOf(pick<{ a: 1 }, never>({ a: 1 })).toEqualTypeOf<{}>());
  });

  describe('#02 => by', () => {
    test('#01 => keeps a value-typed property', () =>
      expectTypeOf(
        pick.by<{ a: 1; b: 'x' }, [1]>({ a: 1, b: 'x' }, 1),
      ).toEqualTypeOf<{ a: 1 }>());

    test('#02 => keeps nothing without values', () =>
      expectTypeOf(pick.by<{ a: 1 }, []>({ a: 1 })).toEqualTypeOf<{}>());
  });

  describe('#03 => deep', () => {
    test('#01 => keeps a key', () =>
      expectTypeOf(pick.deep({ a: 1, b: 2 }, 'a')).toEqualTypeOf<{ a: number }>());

    test('#02 => keeps a value-typed property', () =>
      expectTypeOf(
        pick.deep.by<{ a: 1; b: 'x' }, [1]>({ a: 1, b: 'x' }, 1),
      ).toEqualTypeOf<{ a: 1 }>());
  });
});
