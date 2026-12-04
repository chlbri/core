import * as _castings from '@bemedev/core/lib/globals/castings';

const fn = _castings.common.readonly;

describe('#01 => readonly cast', () => {
  test('#01 => is a function', () => expect(typeof fn).toBe('function'));

  test('#02 => keeps the reference', () => {
    const value = { a: 1 };
    expect(fn(value)).toBe(value);
  });

  test('#03 => keeps a primitive', () => expect(fn(1)).toBe(1));

  test('#04 => keeps an array reference', () => {
    const value = [1, 2];
    expect(fn(value)).toBe(value);
  });
});
