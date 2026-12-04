import * as _castings from '@bemedev/core/lib/globals/castings';

const primitive = _castings.objects.primitive;

describe('#01 => primitive', () => {
  describe('#01 => callable', () => {
    test('#01 => returns the same reference', () => {
      const object = { a: 1 };
      expect(primitive(object)).toBe(object);
    });

    test('#02 => keeps nested values', () =>
      expect(primitive({ a: { b: [1, 2] } })).toEqual({ a: { b: [1, 2] } }));
  });

  describe('#02 => is', () => {
    test('#01 => accepts a primitive object', () =>
      expect(primitive.is({ a: 1, b: 'x' })).toBe(true));

    test('#02 => accepts nested objects', () =>
      expect(primitive.is({ a: { b: 1 } })).toBe(true));

    test('#03 => accepts arrays of primitives', () =>
      expect(primitive.is({ a: [1, 'x'] })).toBe(true));

    test('#04 => accepts an empty object', () =>
      expect(primitive.is({})).toBe(true));

    test('#05 => rejects a function value', () =>
      expect(primitive.is({ a: () => 1 })).toBe(false));

    test('#06 => rejects an array root', () =>
      expect(primitive.is([1, 2])).toBe(false));

    test('#07 => rejects null', () => expect(primitive.is(null)).toBe(false));

    test('#08 => rejects a class instance', () => {
      class Custom {}
      expect(primitive.is(new Custom())).toBe(false);
    });
  });

  describe('#03 => casts', () => {
    test('#01 => forceCast returns the same reference', () => {
      const object = { a: 1 };
      expect(primitive.forceCast(object)).toBe(object);
    });

    test('#02 => dynamic returns the same reference', () => {
      const object = { a: 1 };
      expect(primitive.dynamic(object)).toBe(object);
    });
  });
});
