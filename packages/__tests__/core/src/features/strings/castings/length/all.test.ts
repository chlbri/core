import * as _castings from '@bemedev/core/lib/globals/castings';

const lengthAll = _castings.strings.length;
const lengthIndex = _castings.strings.length;
const lengthLow = _castings.strings.length.low;
const lengthTyped = _castings.strings.length;

describe('#01 => length main', () => {
  test('#00 => is a function', () => expect(typeof lengthAll).toBe('function'));

  test('#01 => reads the length of a string', () => {
    expect(lengthAll('abc')).toBe(3);
  });

  test('#02 => reads zero for an empty string', () => {
    expect(lengthAll('')).toBe(0);
  });

  test('#03 => counts spaces', () => {
    expect(lengthAll('a b c')).toBe(5);
  });
});

describe('#02 => length entry points', () => {
  test('#01 => low reads the length', () => {
    expect(lengthLow('abcd')).toBe(4);
  });

  test('#02 => typed reads the length', () => {
    expect(lengthTyped('abc')).toBe(3);
  });

  test('#03 => index reads the length', () => {
    expect(lengthIndex('ab')).toBe(2);
  });

  test('#04 => attached low reads the length', () => {
    expect(lengthAll.low('abcde')).toBe(5);
  });

  test('#05 => attached typed reads the length', () => {
    expect(lengthAll.typed('ab')).toBe(2);
  });
});
