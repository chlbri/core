import * as _castings from '@bemedev/core/lib/globals/castings';

const omit = _castings.objects.omit;

describe('#01 => omit aggregate', () => {
  describe('#01 => callable', () => {
    test('#01 => removes a key', () =>
      expect(omit({ a: 1, b: 2 }, 'a')).toEqual({ b: 2 }));

    test('#02 => returns a copy without keys', () =>
      expect(omit({ a: 1 })).toEqual({ a: 1 }));
  });

  describe('#02 => strict', () => {
    test('#01 => removes a known key', () =>
      expect(omit.strict({ a: 1, b: 2 }, 'a')).toEqual({ b: 2 }));

    test('#02 => checks a known key', () =>
      expect(omit.strict.is({ a: 1 }, 'a')).toBe(false));
  });

  describe('#03 => const', () => {
    test('#01 => removes a known key', () =>
      expect(omit.const({ a: 1, b: 2 }, 'a')).toEqual({ b: 2 }));

    test('#02 => checks a known key', () =>
      expect(omit.const.is({ a: 1 }, 'b' as never)).toBe(true));
  });

  describe('#04 => is', () => {
    test('#01 => returns true without keys', () =>
      expect(omit.is({ a: 1 })).toBe(true));

    test('#02 => returns false with a match', () =>
      expect(omit.is({ a: 1 }, 'a')).toBe(false));
  });

  describe('#05 => by', () => {
    test('#01 => removes a value', () =>
      expect(omit.by({ a: 1, b: 2 }, 1)).toEqual({ b: 2 }));

    test('#02 => checks a value', () => expect(omit.by.is({ a: 1 }, 1)).toBe(false));
  });

  describe('#06 => deep', () => {
    test('#01 => removes a nested key', () =>
      expect(omit.deep({ a: 1, n: { a: 2, b: 3 } }, 'a')).toEqual({ n: { b: 3 } }));

    test('#02 => removes a nested value', () =>
      expect(omit.deep.by({ a: 1, n: { b: 1, c: 2 } }, 1)).toEqual({ n: { c: 2 } }));
  });

  describe('#07 => deep by', () => {
    test('#01 => removes the value at every depth', () =>
      expect(omit.deep.by({ a: 'x', n: { b: 'x' } }, 'x')).toEqual({ n: {} }));

    test('#02 => checks a nested value', () =>
      expect(omit.deep.by.is({ n: { a: 1 } }, 1)).toBe(false));
  });
});
