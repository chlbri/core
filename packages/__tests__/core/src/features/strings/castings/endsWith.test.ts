import * as _castings from '@bemedev/core/lib/globals/castings';

const endsWith = _castings.strings.endsWith;

describe('#01 => endsWith', () => {
  test('#01 => detects a matching suffix', () => {
    expect(endsWith('hello', 'llo')).toBe(true);
  });

  test('#02 => rejects a different suffix', () => {
    expect(endsWith('hello', 'hel')).toBe(false);
  });

  test('#03 => detects an empty suffix', () => {
    expect(endsWith('hello', '')).toBe(true);
  });

  test('#04 => rejects a non-string value', () => {
    expect(endsWith(42, '2')).toBe(false);
  });

  test('#05 => rejects null', () => expect(endsWith(null, '')).toBe(false));
});
