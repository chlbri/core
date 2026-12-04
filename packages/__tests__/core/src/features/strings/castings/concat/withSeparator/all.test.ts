import sepAll from '#core/features/strings/castings/concat/withSeparator/all';
import sepBuild from '#core/features/strings/castings/concat/withSeparator/build';
import sepIndex from '#core/features/strings/castings/concat/withSeparator/index';
import sepLow from '#core/features/strings/castings/concat/withSeparator/low';
import sepTyped from '#core/features/strings/castings/concat/withSeparator/typed';

describe('#01 => withSeparator main', () => {
  test('#00 => is a function', () => expect(typeof sepAll).toBe('function'));

  test('#01 => joins with the separator', () => {
    expect(sepAll('-', 'a', 'b', 'c')).toBe('a-b-c');
  });

  test('#02 => joins numbers', () => {
    expect(sepAll(',', 1, 2, 3)).toBe('1,2,3');
  });

  test('#03 => returns an empty string without items', () => {
    expect(sepAll('-')).toBe('');
  });
});

describe('#02 => withSeparator entry points', () => {
  test('#01 => typed joins with the separator', () => {
    expect(sepTyped('-', 'a', 'b')).toBe('a-b');
  });

  test('#02 => low joins with the separator', () => {
    expect(sepLow('-', 'a', 'b')).toBe('a-b');
  });

  test('#03 => index joins with the separator', () => {
    expect(sepIndex('-', 'a', 'b')).toBe('a-b');
  });

  test('#04 => attached typed joins', () => {
    expect(sepAll.typed('', 'a', 'b')).toBe('ab');
  });

  test('#05 => attached low joins', () => {
    expect(sepAll.low(',', 'a', 'b')).toBe('a,b');
  });
});

describe('#03 => withSeparator build', () => {
  test('#01 => builds a separator-bound function', () => {
    expect(sepBuild('-')('a', 'b', 'c')).toBe('a-b-c');
  });

  test('#02 => accepts a numeric separator', () => {
    expect(sepBuild(0)('a', 'b')).toBe('a0b');
  });

  test('#03 => attached build binds the separator', () => {
    expect(sepAll.build('|')('a', 'b')).toBe('a|b');
  });
});
