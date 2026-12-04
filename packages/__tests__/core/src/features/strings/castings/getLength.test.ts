import getLength from '#core/features/strings/castings/getLength';

describe('#01 => getLength', () => {
  test('#01 => reads the length of a string', () => {
    expect(getLength('abc')).toBe(3);
  });

  test('#02 => reads zero for an empty string', () => {
    expect(getLength('')).toBe(0);
  });

  test('#03 => counts spaces', () => expect(getLength('a b')).toBe(3));

  test('#04 => counts a long value', () => {
    expect(getLength('abcdefghij')).toBe(10);
  });
});
