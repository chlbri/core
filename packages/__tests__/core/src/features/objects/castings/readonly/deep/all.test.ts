import * as _castings from '@bemedev/core/lib/globals/castings';

const deep = _castings.objects.readonly.deep;

describe('#01 => readonly deep aggregate', () => {
  describe('#01 => callable', () => {
    test('#01 => freezes the object', () =>
      expect(Object.isFrozen(deep({ a: 1 }))).toBe(true));

    test('#02 => returns the same reference', () => {
      const object = { a: 1 };
      expect(deep(object)).toBe(object);
    });
  });

  describe('#02 => not', () => {
    test('#01 => returns the same reference', () => {
      const object = { a: 1 };
      expect(deep.not(object)).toBe(object);
    });

    test('#02 => keeps nested values', () =>
      expect(deep.not({ a: { b: 1 } })).toEqual({ a: { b: 1 } }));
  });
});
