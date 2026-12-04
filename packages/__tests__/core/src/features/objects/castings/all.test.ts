import * as _castings from '@bemedev/core/lib/globals/castings';

const castings = _castings.objects;

describe('#01 => castings', () => {
  describe('#01 => callable', () => {
    test('#01 => returns the same reference', () => {
      const object = { a: 1 };
      expect(castings(object)).toBe(object);
    });

    test('#02 => keeps the values', () =>
      expect(castings({ a: 1 })).toEqual({ a: 1 }));
  });

  describe('#02 => type', () => {
    test('#01 => equals the Object constructor', () =>
      expect(castings.type).toBe(Object));

    test('#02 => creates an empty object', () =>
      expect(castings.type()).toEqual({}));
  });

  describe('#03 => keys', () => {
    test('#01 => lists the keys', () =>
      expect(castings.keys({ a: 1, b: 2 })).toEqual(['a', 'b']));

    test('#02 => lists an empty array', () => expect(castings.keys({})).toEqual([]));
  });

  describe('#04 => values', () => {
    test('#01 => lists the values', () =>
      expect(castings.values({ a: 1, b: 2 })).toEqual([1, 2]));

    test('#02 => lists an empty array', () =>
      expect(castings.values({})).toEqual([]));
  });

  describe('#05 => entries', () => {
    test('#01 => lists the entries', () =>
      expect(castings.entries({ a: 1 })).toEqual([['a', 1]]));

    test('#02 => lists an empty array', () =>
      expect(castings.entries({})).toEqual([]));
  });

  describe('#06 => byKey', () => {
    test('#01 => reads a property', () =>
      expect(castings.byKey({ a: 1 }, 'a')).toBe(1));

    test('#02 => reads a nested property', () =>
      expect(castings.byKey({ a: { b: 2 } }, 'a')).toEqual({ b: 2 }));
  });

  describe('#07 => hasKeys', () => {
    test('#01 => accepts existing keys', () =>
      expect(castings.hasKeys({ a: 1, b: 2 }, 'a', 'b')).toBe(true));

    test('#02 => rejects a missing key', () =>
      expect(castings.hasKeys({ a: 1 }, 'b')).toBe(false));
  });

  describe('#08 => omit', () => {
    test('#01 => removes a key', () =>
      expect(castings.omit({ a: 1, b: 2 }, 'a')).toEqual({ b: 2 }));

    test('#02 => removes a nested key', () =>
      expect(castings.omit.deep({ a: 1, n: { a: 2 } }, 'a')).toEqual({ n: {} }));
  });

  describe('#09 => pick', () => {
    test('#01 => keeps a key', () =>
      expect(castings.pick({ a: 1, b: 2 }, 'a')).toEqual({ a: 1 }));

    test('#02 => keeps a nested key', () =>
      expect(castings.pick.deep({ a: 1, n: { a: 2 } }, 'a')).toEqual({
        a: 1,
        n: { a: 2 },
      }));
  });

  describe('#10 => reverse', () => {
    test('#01 => swaps keys and values', () =>
      expect(castings.reverse({ a: 'x', b: 'y' })).toEqual({ x: 'a', y: 'b' }));

    test('#02 => keeps an empty object', () =>
      expect(castings.reverse({})).toEqual({}));
  });

  describe('#11 => readonly', () => {
    test('#01 => freezes the object', () =>
      expect(Object.isFrozen(castings.readonly({ a: 1 }))).toBe(true));

    test('#02 => deep freezes the object', () =>
      expect(Object.isFrozen(castings.readonly.deep({ a: 1 }))).toBe(true));
  });

  describe('#12 => freeze', () => {
    test('#01 => freezes the object', () =>
      expect(Object.isFrozen(castings.freeze({ a: 1 }))).toBe(true));

    test('#02 => freezes deeply', () =>
      expect(Object.isFrozen(castings.freeze.deep({ a: 1 }))).toBe(true));
  });

  describe('#13 => require', () => {
    test('#01 => assigns properties', () =>
      expect(castings.require({ a: 1 }, { b: 2 })).toEqual({ a: 1, b: 2 }));

    test('#02 => checks the required state', () =>
      expect(castings.require.is({ a: 1 })).toBe(true));
  });

  describe('#14 => records', () => {
    test('#01 => ru returns the same reference', () => {
      const object = { a: 1 };
      expect(castings.ru(object)).toBe(object);
    });

    test('#02 => ra returns the same reference', () => {
      const object = { a: 1 };
      expect(castings.ra(object)).toBe(object);
    });
  });

  describe('#15 => primitive', () => {
    test('#01 => returns the same reference', () => {
      const object = { a: 1 };
      expect(castings.primitive(object)).toBe(object);
    });

    test('#02 => accepts a primitive object', () =>
      expect(castings.primitive.is({ a: 1 })).toBe(true));
  });

  describe('#16 => noExtra', () => {
    test('#01 => builds an identity function', () => {
      const object = { a: 1 };
      expect(castings.noExtra({ a: 1 })(object)).toBe(object);
    });

    test('#02 => works without a schema', () => {
      const object = { a: 1 };
      expect(castings.noExtra()(object)).toBe(object);
    });
  });

  describe('#17 => casts', () => {
    test('#01 => forceCast returns the same reference', () => {
      const object = { a: 1 };
      expect(castings.forceCast(object)).toBe(object);
    });

    test('#02 => dynamic returns the same reference', () => {
      const object = { a: 1 };
      expect(castings.dynamic(object)).toBe(object);
    });
  });

  describe('#18 => trueObject', () => {
    test('#01 => returns the same reference', () => {
      const object = { a: 1 };
      expect(castings.trueObject(object)).toBe(object);
    });

    test('#02 => rejects an array', () =>
      expect(castings.trueObject.is([])).toBe(false));
  });
});
