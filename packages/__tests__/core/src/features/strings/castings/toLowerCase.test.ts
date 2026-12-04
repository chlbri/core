import * as _castings from '@bemedev/core/lib/globals/castings';

const toLowerCase = _castings.strings.toLowerCase;

describe('#01 => toLowerCase', () => {
  test('#01 => lowercases a word', () => {
    expect(toLowerCase('ABC')).toBe('abc');
  });

  test('#02 => lowercases mixed case', () => {
    expect(toLowerCase('AbCd')).toBe('abcd');
  });

  test('#03 => keeps lowercase unchanged', () => {
    expect(toLowerCase('abc')).toBe('abc');
  });

  test('#04 => handles an empty string', () => {
    expect(toLowerCase('')).toBe('');
  });
});
