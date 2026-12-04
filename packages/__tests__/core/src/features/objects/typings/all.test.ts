import * as _typings from '@bemedev/core/lib/globals/typings';

const typings = _typings.objects;

describe('#01 => typings aggregate runtime', () => {
  describe('#01 => callable', () => {
    test('#01 => returns undefined', () =>
      expect(typings({ a: 1 })).toBeUndefined());

    test('#02 => returns undefined without a value', () =>
      expect(typings()).toBeUndefined());
  });

  describe('#02 => casts', () => {
    test('#01 => forceCast returns undefined', () =>
      expect(typings.forceCast(1)).toBeUndefined());

    test('#02 => dynamic returns undefined', () =>
      expect(typings.dynamic({ a: 1 })).toBeUndefined());

    test('#03 => is returns undefined', () =>
      expect(typings.is({ a: 1 })).toBeUndefined());

    test('#04 => type is undefined', () => expect(typings.type).toBeUndefined());
  });

  describe('#03 => members', () => {
    test('#01 => keys returns undefined', () =>
      expect(typings.keys({ a: 1 })).toBeUndefined());

    test('#02 => values returns undefined', () =>
      expect(typings.values({ a: 1 })).toBeUndefined());

    test('#03 => entries returns undefined', () =>
      expect(typings.entries({ a: 1 })).toBeUndefined());

    test('#04 => byKey returns undefined', () =>
      expect(typings.byKey({ a: 1 }, 'a')).toBeUndefined());

    test('#05 => hasKeys returns undefined', () =>
      expect(typings.hasKeys({ a: 1 }, 'a')).toBeUndefined());

    test('#06 => omit returns undefined', () =>
      expect(typings.omit({ a: 1 }, 'a')).toBeUndefined());

    test('#07 => pick returns undefined', () =>
      expect(typings.pick({ a: 1 }, 'a')).toBeUndefined());

    test('#08 => reverse returns undefined', () =>
      expect(typings.reverse({ a: 'x' })).toBeUndefined());

    test('#09 => readonly returns undefined', () =>
      expect(typings.readonly({ a: 1 })).toBeUndefined());

    test('#10 => freeze returns undefined', () =>
      expect(typings.freeze({ a: 1 })).toBeUndefined());

    test('#11 => require returns undefined', () =>
      expect(typings.require({ a: 1 }, { b: 2 })).toBeUndefined());

    test('#12 => ru returns undefined', () =>
      expect(typings.ru({ a: 1 })).toBeUndefined());

    test('#13 => rn returns undefined', () =>
      expect(typings.rn({})).toBeUndefined());

    test('#14 => ra returns undefined', () =>
      expect(typings.ra({ a: 1 })).toBeUndefined());

    test('#15 => primitive returns undefined', () =>
      expect(typings.primitive({ a: 1 })).toBeUndefined());

    test('#16 => trueObject returns undefined', () =>
      expect(typings.trueObject({ a: 1 })).toBeUndefined());
  });

  describe('#04 => nested members', () => {
    test('#01 => keys.union returns undefined', () =>
      expect(typings.keys.union({ a: 1 })).toBeUndefined());

    test('#02 => values.union returns undefined', () =>
      expect(typings.values.union({ a: 1 })).toBeUndefined());

    test('#03 => readonly.deep returns undefined', () =>
      expect(typings.readonly.deep({ a: 1 })).toBeUndefined());

    test('#04 => freeze.deep.not returns undefined', () =>
      expect(typings.freeze.deep.not({ a: 1 })).toBeUndefined());

    test('#05 => omit.by.is builds a predicate', () =>
      expect(typings.omit.by.is({ a: 1 }, 1)({ a: 1 })).toBeUndefined());

    test('#06 => require.is.deep returns undefined', () =>
      expect(typings.require.is.deep({ a: 1 })).toBeUndefined());

    test('#07 => keyTypes builds a typing function', () =>
      expect(typings.keyTypes()({ a: 'number' })).toBeUndefined());
  });
});
