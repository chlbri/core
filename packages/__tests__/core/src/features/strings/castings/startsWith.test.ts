import * as _castings from '@bemedev/core/lib/globals/castings';

const startsWith = _castings.strings.startsWith;

describe('#01 => startsWith', () => {
  test('#01 => detects a matching prefix', () => {
    expect(startsWith('hello', 'hel')).toBe(true);
  });

  test('#02 => rejects a different prefix', () => {
    expect(startsWith('hello', 'llo')).toBe(false);
  });

  test('#03 => detects an empty prefix', () => {
    expect(startsWith('hello', '')).toBe(true);
  });

  test('#04 => rejects a non-string value', () => {
    expect(startsWith(42, '4')).toBe(false);
  });

  test('#05 => rejects undefined', () => {
    expect(startsWith(undefined, '')).toBe(false);
  });
});
