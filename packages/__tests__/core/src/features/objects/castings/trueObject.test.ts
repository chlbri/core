import * as _castings from '@bemedev/core/lib/globals/castings';

const trueObject = _castings.objects.trueObject;

describe('#01 => trueObject', () => {
  describe('#01 => callable', () => {
    test('#01 => returns the same reference', () => {
      const object = { a: 1 };
      expect(trueObject(object)).toBe(object);
    });

    test('#02 => keeps the values', () =>
      expect(trueObject({ a: 1 })).toEqual({ a: 1 }));
  });

  describe('#02 => is', () => {
    test('#01 => accepts a plain object', () =>
      expect(trueObject.is({ a: 1 })).toBe(true));

    test('#02 => accepts an empty object', () =>
      expect(trueObject.is({})).toBe(true));

    test('#03 => rejects an array', () => expect(trueObject.is([])).toBe(false));
    test('#04 => rejects null', () => expect(trueObject.is(null)).toBe(false));

    test('#05 => rejects undefined', () =>
      expect(trueObject.is(undefined)).toBe(false));

    test('#06 => rejects a class instance', () => {
      class Custom {}
      expect(trueObject.is(new Custom())).toBe(false);
    });
  });

  describe('#03 => casts', () => {
    test('#01 => forceCast returns the same reference', () => {
      const object = { a: 1 };
      expect(trueObject.forceCast(object)).toBe(object);
    });

    test('#02 => dynamic returns the same reference', () => {
      const object = { a: 1 };
      expect(trueObject.dynamic(object)).toBe(object);
    });
  });
});
