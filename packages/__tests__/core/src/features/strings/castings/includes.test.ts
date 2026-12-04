import * as _castings from '@bemedev/core/lib/globals/castings';

const includes = _castings.strings.includes;

describe('#01 => includes', () => {
  test('#01 => finds a single segment', () => {
    expect(includes('hello world', 'world')).toBe(true);
  });

  test('#02 => finds the second segment', () => {
    expect(includes('hello world', 'nope', 'lo')).toBe(true);
  });

  test('#03 => rejects when no segment matches', () => {
    expect(includes('hello world', 'xyz', 'abc')).toBe(false);
  });

  test('#04 => rejects a non-string value', () => {
    expect(includes(42, '4')).toBe(false);
  });

  test('#05 => rejects an undefined value', () => {
    expect(includes(undefined, 'a')).toBe(false);
  });

  test('#06 => rejects an empty segment list', () => {
    expect(includes('hello')).toBe(false);
  });
});
