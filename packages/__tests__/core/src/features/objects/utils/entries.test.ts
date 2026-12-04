import { checkEntries } from '#core/features/objects/utils/entries';

describe('#01 => checkEntries', () => {
  describe('#01 => typeof schema', () => {
    test('#01 => accepts matching primitive types', () =>
      expect(checkEntries({ a: 'number', b: 'string' }, { a: 1, b: 'x' })).toBe(
        true,
      ));

    test('#02 => rejects a mismatched type', () =>
      expect(checkEntries({ a: 'number' }, { a: '1' })).toBe(false));

    test('#03 => rejects a missing key', () =>
      expect(checkEntries({ a: 'number' }, { b: 1 })).toBe(false));

    test('#04 => ignores extra keys', () =>
      expect(checkEntries({ a: 'number' }, { a: 1, b: 2 })).toBe(true));

    test('#05 => accepts an empty schema', () =>
      expect(checkEntries({}, { a: 1 })).toBe(true));

    test('#06 => accepts an empty object', () =>
      expect(checkEntries({}, {})).toBe(true));
  });

  describe('#02 => checker schema', () => {
    const isPositive = (value: unknown): value is number =>
      typeof value === 'number' && value > 0;

    test('#01 => accepts a passing checker', () =>
      expect(checkEntries({ a: isPositive }, { a: 3 })).toBe(true));

    test('#02 => rejects a failing checker', () =>
      expect(checkEntries({ a: isPositive }, { a: -1 })).toBe(false));

    test('#03 => rejects a missing key before the checker', () =>
      expect(checkEntries({ a: isPositive }, {})).toBe(false));
  });

  describe('#03 => nested schema', () => {
    test('#01 => rejects an untraversed nested schema', () =>
      expect(checkEntries({ a: { b: 'number' } }, { a: { b: 1 } })).toBe(false));

    test('#02 => rejects a non supported expectation', () =>
      expect(checkEntries({ a: 1 as never }, { a: 1 })).toBe(false));
  });
});
