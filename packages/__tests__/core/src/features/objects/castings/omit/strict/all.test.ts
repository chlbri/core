import * as _castings from '@bemedev/core/lib/globals/castings';

const omit = _castings.objects.omit.strict;

describe('#01 => omit strict aggregate', () => {
  describe('#01 => callable', () => {
    test('#01 => removes a key', () =>
      expect(omit({ a: 1, b: 2 }, 'a')).toEqual({ b: 2 }));

    test('#02 => returns a copy without keys', () =>
      expect(omit({ a: 1 })).toEqual({ a: 1 }));
  });

  describe('#02 => is', () => {
    test('#01 => returns true without keys', () =>
      expect(omit.is({ a: 1 })).toBe(true));

    test('#02 => returns false with a match', () =>
      expect(omit.is({ a: 1 }, 'a')).toBe(false));
  });
});
