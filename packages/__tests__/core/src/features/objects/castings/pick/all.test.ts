import * as _castings from '@bemedev/core/lib/globals/castings';

const pick = _castings.objects.pick;

describe('#01 => pick aggregate', () => {
  describe('#01 => callable', () => {
    test('#01 => keeps a key', () =>
      expect(pick({ a: 1, b: 2 }, 'a')).toEqual({ a: 1 }));

    test('#02 => keeps nothing without keys', () =>
      expect(pick({ a: 1 })).toEqual({}));
  });

  describe('#02 => by', () => {
    test('#01 => keeps a value', () =>
      expect(pick.by({ a: 1, b: 2 }, 1)).toEqual({ a: 1 }));

    test('#02 => keeps nothing without values', () =>
      expect(pick.by({ a: 1 })).toEqual({}));
  });

  describe('#03 => deep', () => {
    test('#01 => keeps a nested key', () =>
      expect(pick.deep({ a: 1, n: { a: 2 } }, 'a')).toEqual({ a: 1, n: { a: 2 } }));

    test('#02 => keeps a nested value', () =>
      expect(pick.deep.by({ a: 1, n: { b: 1 } }, 1)).toEqual({ a: 1, n: { b: 1 } }));
  });
});
