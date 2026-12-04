import * as _castings from '@bemedev/core/lib/globals/castings';

const omit = _castings.objects.omit.deep;

describe('#01 => omit deep aggregate', () => {
  describe('#01 => callable', () => {
    test('#01 => removes a nested key', () =>
      expect(omit({ a: 1, n: { a: 2 } }, 'a')).toEqual({ n: {} }));

    test('#02 => returns a copy without keys', () =>
      expect(omit({ a: 1 })).toEqual({ a: 1 }));
  });

  describe('#02 => by', () => {
    test('#01 => removes a nested value', () =>
      expect(omit.by({ a: 1, n: { b: 1 } }, 1)).toEqual({ n: {} }));

    test('#02 => checks a nested value', () =>
      expect(omit.by.is({ n: { a: 1 } }, 1)).toBe(false));
  });

  describe('#03 => is', () => {
    test('#01 => returns true without keys', () =>
      expect(omit.is({ a: 1 })).toBe(true));

    test('#02 => returns false with a nested match', () =>
      expect(omit.is({ n: { a: 1 } }, 'a')).toBe(false));
  });
});
