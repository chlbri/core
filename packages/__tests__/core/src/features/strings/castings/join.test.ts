import * as _castings from '@bemedev/core/lib/globals/castings';

const join = _castings.strings.join;

describe('#01 => join', () => {
  test('#01 => joins with a custom separator', () => {
    expect(join('-', 'a', 'b', 'c')).toBe('a-b-c');
  });

  test('#02 => joins with a space by default', () => {
    expect(join(' ', 'a', 'b')).toBe('a b');
  });

  test('#03 => returns a single value unchanged', () => {
    expect(join('-', 'a')).toBe('a');
  });

  test('#04 => returns an empty string without values', () => {
    expect(join()).toBe('');
  });

  test('#05 => joins with an empty separator', () => {
    expect(join('', 'a', 'b')).toBe('ab');
  });

  test('#06 => joins numeric values', () => {
    expect(join(',', '1', '2', '3')).toBe('1,2,3');
  });
});
