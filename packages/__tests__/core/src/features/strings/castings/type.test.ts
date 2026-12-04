import * as _castings from '@bemedev/core/lib/globals/castings';

const type = _castings.strings.type;

describe('#01 => type', () => {
  test('#01 => references the String constructor', () => {
    expect(type).toBe(String);
  });

  test('#02 => coerces a number', () => expect(type(42)).toBe('42'));
  test('#03 => coerces a boolean', () => expect(type(true)).toBe('true'));

  test('#04 => returns a string unchanged', () => {
    expect(type('abc')).toBe('abc');
  });
});
