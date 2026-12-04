import concatAll from '#core/features/strings/castings/concat/all';
import concatIndex from '#core/features/strings/castings/concat/index';
import concatLow from '#core/features/strings/castings/concat/low';
import concatTyped from '#core/features/strings/castings/concat/typed';
import concatUtil from '#core/features/strings/castings/concat/utils';

describe('#01 => concat main', () => {
  test('#00 => is a function', () => expect(typeof concatAll).toBe('function'));

  test('#01 => concatenates values', () => {
    expect(concatAll('a', 'b', 'c')).toBe('abc');
  });

  test('#02 => returns an empty string without values', () => {
    expect(concatAll()).toBe('');
  });

  test('#03 => returns a single value', () => {
    expect(concatAll('x')).toBe('x');
  });

  test('#04 => concatenates numbers', () => {
    expect(concatAll(1, 2, 3)).toBe('123');
  });
});

describe('#02 => concat utils', () => {
  test('#01 => joins with the separator', () => {
    expect(concatUtil('-', 'a', 'b', 'c')).toBe('a-b-c');
  });

  test('#02 => joins without a separator', () => {
    expect(concatUtil('', 'a', 'b')).toBe('ab');
  });

  test('#03 => returns an empty string without items', () => {
    expect(concatUtil(',')).toBe('');
  });

  test('#04 => joins numeric values', () => {
    expect(concatUtil(':', 1, 2)).toBe('1:2');
  });
});

describe('#03 => concat entry points', () => {
  test('#01 => index concatenates', () => {
    expect(concatIndex('a', 'b')).toBe('ab');
  });

  test('#02 => low concatenates', () => {
    expect(concatLow('a', 'b', 'c')).toBe('abc');
  });

  test('#03 => typed concatenates', () => {
    expect(concatTyped('a', 'b')).toBe('ab');
  });

  test('#04 => attached low concatenates', () => {
    expect(concatAll.low('a', 'b')).toBe('ab');
  });

  test('#05 => attached typed concatenates', () => {
    expect(concatAll.typed('a', 'b', 'c')).toBe('abc');
  });
});
