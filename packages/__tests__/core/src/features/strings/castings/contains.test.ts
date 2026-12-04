import * as _castings from '@bemedev/core/lib/globals/castings';

const contains = _castings.strings.contains;

describe('#01 => contains', () => {
  test('#01 => finds a single segment', () => {
    expect(contains('hello world', 'world')).toBe(true);
  });

  test('#02 => finds the second segment', () => {
    expect(contains('hello world', 'nope', 'lo')).toBe(true);
  });

  test('#03 => rejects when no segment matches', () => {
    expect(contains('hello world', 'xyz', 'abc')).toBe(false);
  });

  test('#04 => rejects a non-string value', () => {
    expect(contains(42, '4')).toBe(false);
  });

  test('#05 => rejects an empty segment list', () => {
    expect(contains('hello')).toBe(false);
  });
});
