import * as _castings from '@bemedev/core/lib/globals/castings';

const deep = _castings.objects.pick.deep;

describe('#01 => pick deep aggregate', () => {
  describe('#01 => callable', () => {
    test('#01 => keeps a nested key', () =>
      expect(deep({ a: 1, n: { a: 2 } }, 'a')).toEqual({ a: 1, n: { a: 2 } }));

    test('#02 => keeps nothing without keys', () =>
      expect(deep({ a: 1 })).toEqual({}));
  });

  describe('#02 => by', () => {
    test('#01 => keeps a nested value', () =>
      expect(deep.by({ a: 1, n: { b: 1 } }, 1)).toEqual({ a: 1, n: { b: 1 } }));

    test('#02 => keeps nothing without values', () =>
      expect(deep.by({ a: 1 })).toEqual({}));
  });
});
