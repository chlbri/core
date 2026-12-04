import * as _castings from '@bemedev/core/lib/globals/castings';

const fn = _castings.common.readonly;
const deep = _castings.common.readonly.deep;
const index = _castings.common.readonly;
const not = _castings.common.readonly.not;

describe('#01 => readonly all', () => {
  test('#01 => is the index helper', () => expect(fn).toBe(index));
  test('#02 => exposes deep', () => expect(fn.deep).toBe(deep));
  test('#03 => exposes not', () => expect(fn.not).toBe(not));

  test('#04 => keeps the reference', () => {
    const value = { a: 1 };
    expect(fn(value)).toBe(value);
  });

  test('#05 => deep keeps a nested reference', () => {
    const value = { a: { b: 1 } };
    expect(fn.deep(value)).toBe(value);
  });

  test('#06 => not keeps the reference', () => {
    const value = { a: 1 } as { readonly a: number };
    expect(fn.not(value)).toBe(value);
  });

  test('#07 => deep.not keeps a nested reference', () => {
    const value = { a: { b: 1 } } as const;
    expect(fn.deep.not(value)).toBe(value);
  });
});
