import fn from '#core/features/common/castings/is/nullish';

describe('#01 => is nullish', () => {
  test('#01 => accepts null', () => expect(fn(null)).toBe(true));
  test('#02 => accepts undefined', () => expect(fn(undefined)).toBe(true));
  test('#03 => rejects zero', () => expect(fn(0)).toBe(false));
  test('#04 => rejects an empty string', () => expect(fn('')).toBe(false));
  test('#05 => rejects false', () => expect(fn(false)).toBe(false));
});
