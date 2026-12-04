import * as _castings from '@bemedev/core/lib/globals/castings';

const fn = _castings.common.required;
const deep = _castings.common.required.deep;
const index = _castings.common.required;

describe('#01 => required all', () => {
  test('#01 => is the index helper', () => expect(fn).toBe(index));
  test('#02 => exposes deep', () => expect(fn.deep).toBe(deep));
  test('#03 => keeps a value', () => expect(fn('a')).toBe('a'));

  test('#04 => deep keeps the object reference', () => {
    const value = { a: 1 };
    expect(fn.deep(value)).toBe(value);
  });
});
