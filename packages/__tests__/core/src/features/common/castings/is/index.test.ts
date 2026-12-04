import defined from '#core/features/common/castings/is/defined';
import fn from '#core/features/common/castings/is/index';

describe('#01 => is index', () => {
  test('#01 => is the defined guard', () => expect(fn).toBe(defined));
  test('#02 => accepts a value', () => expect(fn(1)).toBe(true));
  test('#03 => rejects null', () => expect(fn(null)).toBe(false));
});
