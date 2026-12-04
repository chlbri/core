import * as _castings from '@bemedev/core/lib/globals/castings';

const length = _castings.arrays._length;

describe('#01 => length', () => {
  test('#01 => counts three values', () => expect(length(1, 2, 3)).toBe(3));
  test('#02 => counts zero values', () => expect(length()).toBe(0));
  test('#03 => counts one value', () => expect(length('a')).toBe(1));
  test('#04 => counts strings', () => expect(length('a', 'b')).toBe(2));

  test('#05 => counts nested arrays as values', () =>
    expect(length([1], [2])).toBe(2));
});
