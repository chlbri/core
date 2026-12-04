import * as _castings from '@bemedev/core/lib/globals/castings';

const fn = _castings.common.any;

describe('#01 => any cast', () => {
  test('#01 => is a function', () => expect(typeof fn).toBe('function'));
  test('#02 => keeps a string', () => expect(fn('a')).toBe('a'));
  test('#03 => keeps a number', () => expect(fn(0)).toBe(0));

  test('#04 => keeps the same object reference', () => {
    const value = { a: 1 };
    expect(fn(value)).toBe(value);
  });

  test('#05 => forceCast keeps a string', () => expect(fn.forceCast('a')).toBe('a'));
  test('#06 => dynamic keeps a number', () => expect(fn.dynamic(1)).toBe(1));
});
