import { isRequiredDeep } from '#core/features/objects/utils/require';

describe('#01 => isRequiredDeep', () => {
  describe('#01 => objects', () => {
    test('#01 => accepts a fully defined object', () =>
      expect(isRequiredDeep({ a: 1, b: 'x' })).toBe(true));

    test('#02 => accepts an empty object', () =>
      expect(isRequiredDeep({})).toBe(true));

    test('#03 => rejects a top-level undefined', () =>
      expect(isRequiredDeep({ a: undefined })).toBe(false));

    test('#04 => rejects a top-level null', () =>
      expect(isRequiredDeep({ a: null })).toBe(false));

    test('#05 => rejects a nested undefined', () =>
      expect(isRequiredDeep({ a: { b: undefined } })).toBe(false));

    test('#06 => rejects a nested null', () =>
      expect(isRequiredDeep({ a: { b: null } })).toBe(false));

    test('#07 => accepts falsy defined values', () =>
      expect(isRequiredDeep({ a: 0, b: '', c: false })).toBe(true));

    test('#08 => accepts NaN', () => expect(isRequiredDeep({ a: NaN })).toBe(true));
  });

  describe('#02 => arrays', () => {
    test('#01 => accepts an empty array', () =>
      expect(isRequiredDeep([])).toBe(true));

    test('#02 => accepts defined items', () =>
      expect(isRequiredDeep([1, 'a', false])).toBe(true));

    test('#03 => rejects a null item', () =>
      expect(isRequiredDeep([1, null])).toBe(false));

    test('#04 => rejects a nested undefined in an object item', () =>
      expect(isRequiredDeep([{ a: undefined }])).toBe(false));

    test('#05 => accepts deeply nested arrays', () =>
      expect(isRequiredDeep([[1], [{ a: 2 }]])).toBe(true));
  });

  describe('#03 => scalars', () => {
    test('#01 => rejects undefined', () =>
      expect(isRequiredDeep(undefined)).toBe(false));

    test('#02 => rejects null', () => expect(isRequiredDeep(null)).toBe(false));
    test('#03 => accepts zero', () => expect(isRequiredDeep(0)).toBe(true));

    test('#04 => accepts an empty string', () =>
      expect(isRequiredDeep('')).toBe(true));

    test('#05 => accepts false', () => expect(isRequiredDeep(false)).toBe(true));

    test('#06 => accepts a function', () =>
      expect(isRequiredDeep(() => 1)).toBe(true));
  });
});
