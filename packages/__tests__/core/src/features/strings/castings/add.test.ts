import * as _castings from '@bemedev/core/lib/globals/castings';

const add = _castings.strings.add;

describe('#01 => add', () => {
  test('#01 => returns the value unchanged by default', () => {
    expect(add('abc')).toBe('abc');
  });

  test('#02 => prepends the before prefix', () => {
    expect(add('abc', '[')).toBe('[abc');
  });

  test('#03 => appends the after suffix', () => {
    expect(add('abc', '', ']')).toBe('abc]');
  });

  test('#04 => wraps the value between both', () => {
    expect(add('abc', '[', ']')).toBe('[abc]');
  });

  test('#05 => wraps an empty string', () => {
    expect(add('', '<', '>')).toBe('<>');
  });
});
