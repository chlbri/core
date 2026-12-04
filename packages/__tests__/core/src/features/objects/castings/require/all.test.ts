import * as _castings from '@bemedev/core/lib/globals/castings';

const require = _castings.objects.require;

describe('#01 => require aggregate', () => {
  describe('#01 => callable', () => {
    test('#01 => assigns properties', () =>
      expect(require({ a: 1 }, { b: 2 })).toEqual({ a: 1, b: 2 }));

    test('#02 => returns the same reference', () => {
      const object = { a: 1 };
      expect(require(object, { b: 2 })).toBe(object);
    });
  });

  describe('#02 => strict', () => {
    test('#01 => assigns an optional key', () =>
      expect(require.strict({} as { a?: number }, { a: 1 })).toEqual({ a: 1 }));

    test('#02 => mutates the source', () => {
      const object: { a?: number } = {};
      require.strict(object, { a: 1 });
      expect(object).toEqual({ a: 1 });
    });
  });

  describe('#03 => const', () => {
    test('#01 => assigns an optional key', () =>
      expect(require.const({} as { a?: number }, { a: 1 })).toEqual({ a: 1 }));

    test('#02 => returns the same reference', () => {
      const object: { a?: number } = {};
      expect(require.const(object, { a: 1 })).toBe(object);
    });
  });

  describe('#04 => is', () => {
    test('#01 => accepts a defined object', () =>
      expect(require.is({ a: 1 })).toBe(true));

    test('#02 => rejects a null value', () =>
      expect(require.is({ a: null })).toBe(false));
  });

  describe('#05 => is deep', () => {
    test('#01 => accepts a nested defined object', () =>
      expect(require.is.deep({ n: { a: 1 } })).toBe(true));

    test('#02 => rejects a nested null', () =>
      expect(require.is.deep({ n: { a: null } })).toBe(false));
  });
});
