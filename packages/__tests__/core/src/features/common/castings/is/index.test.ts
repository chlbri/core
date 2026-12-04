import * as _castings from '@bemedev/core/lib/globals/castings';

const defined = _castings.common.is.defined;
const fn = _castings.common.is.defined;

describe('#01 => is index', () => {
  test('#01 => is the defined guard', () => expect(fn).toBe(defined));
  test('#02 => accepts a value', () => expect(fn(1)).toBe(true));
  test('#03 => rejects null', () => expect(fn(null)).toBe(false));
});
