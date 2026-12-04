import * as _typings from '@bemedev/core/lib/globals/typings';

const deep = _typings.objects.pick.deep;

describe('#01 => typings pick deep aggregate', () => {
  describe('#01 => callable', () => {
    test('#01 => keeps a key', () =>
      expectTypeOf(deep({ a: 1, b: 2 }, 'a')).toEqualTypeOf<{ a: number }>());

    test('#02 => keeps nothing without keys', () =>
      expectTypeOf(deep<{ a: 1 }, never>({ a: 1 })).toEqualTypeOf<{}>());
  });

  describe('#02 => by', () => {
    test('#01 => keeps a value-typed property', () =>
      expectTypeOf(
        deep.by<{ a: 1; b: 'x' }, [1]>({ a: 1, b: 'x' }, 1),
      ).toEqualTypeOf<{ a: 1 }>());

    test('#02 => keeps nothing without values', () =>
      expectTypeOf(deep.by<{ a: 1 }, []>({ a: 1 })).toEqualTypeOf<{}>());
  });
});
