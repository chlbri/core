import * as _castings from '@bemedev/core/lib/globals/castings';

const readonly = _castings.objects.readonly;

describe('#01 => readonly aggregate', () => {
  describe('#01 => callable', () => {
    test('#01 => freezes the object', () =>
      expect(Object.isFrozen(readonly({ a: 1 }))).toBe(true));

    test('#02 => keeps the values', () =>
      expect(readonly({ a: 1 })).toEqual({ a: 1 }));
  });

  describe('#02 => forceCast', () => {
    test('#01 => freezes the value', () =>
      expect(Object.isFrozen(readonly.forceCast({ a: 1 }))).toBe(true));

    test('#02 => returns the same reference', () => {
      const object = { a: 1 };
      expect(readonly.forceCast(object)).toBe(object);
    });
  });

  describe('#03 => dynamic', () => {
    test('#01 => freezes the value', () =>
      expect(Object.isFrozen(readonly.dynamic({ a: 1 }))).toBe(true));

    test('#02 => returns the same reference', () => {
      const object = { a: 1 };
      expect(readonly.dynamic(object)).toBe(object);
    });
  });

  describe('#04 => is', () => {
    test('#01 => detects a frozen object', () =>
      expect(readonly.is(Object.freeze({}))).toBe(true));

    test('#02 => rejects a mutable object', () =>
      expect(readonly.is({})).toBe(false));
  });

  describe('#05 => not', () => {
    test('#01 => returns the same reference', () => {
      const object = { a: 1 };
      expect(readonly.not(object)).toBe(object);
    });

    test('#02 => keeps the values', () =>
      expect(readonly.not({ a: 1 })).toEqual({ a: 1 }));
  });

  describe('#06 => deep', () => {
    test('#01 => freezes the object', () =>
      expect(Object.isFrozen(readonly.deep({ a: 1 }))).toBe(true));

    test('#02 => exposes a deep not', () => {
      const object = { a: 1 };
      expect(readonly.deep.not(object)).toBe(object);
    });
  });
});
