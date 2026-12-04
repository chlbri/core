import * as _castings from '@bemedev/core/lib/globals/castings';

const compareAll = _castings.strings.length.compare;
const compareIndex = _castings.strings.length.compare;
const compareLow = _castings.strings.length.compare.low;
const numberAll = _castings.strings.length.compare.number;
const numberIndex = _castings.strings.length.compare.number;
const numberLow = _castings.strings.length.compare.number.low;
const numberTyped = _castings.strings.length.compare.number;
const compareTyped = _castings.strings.length.compare;

describe('#01 => compare main', () => {
  test('#00 => is a function', () => expect(typeof compareAll).toBe('function'));

  test('#01 => returns -1 when shorter', () => {
    expect(compareAll('ab', 'abc')).toBe(-1);
  });

  test('#02 => returns 0 when equal', () => {
    expect(compareAll('ab', 'cd')).toBe(0);
  });

  test('#03 => returns 1 when longer', () => {
    expect(compareAll('abc', 'a')).toBe(1);
  });
});

describe('#02 => compare low', () => {
  test('#01 => returns -1 when shorter', () => {
    expect(compareLow('ab', 'abc')).toBe(-1);
  });

  test('#02 => returns 0 when equal', () => {
    expect(compareLow('ab', 'cd')).toBe(0);
  });

  test('#03 => returns 1 when longer', () => {
    expect(compareLow('abc', 'a')).toBe(1);
  });
});

describe('#03 => compare entry points', () => {
  test('#01 => typed compares lengths', () => {
    expect(compareTyped('ab', 'abc')).toBe(-1);
  });

  test('#02 => index compares lengths', () => {
    expect(compareIndex('abc', 'abcd')).toBe(-1);
  });

  test('#03 => attached low compares lengths', () => {
    expect(compareAll.low('ab', 'abc')).toBe(-1);
  });
});

describe('#04 => compare number low', () => {
  test('#01 => returns 0 when lengths match', () => {
    expect(numberLow('ab', 2)).toBe(0);
  });

  test('#02 => returns 1 when longer', () => {
    expect(numberLow('abc', 2)).toBe(1);
  });

  test('#03 => returns -1 when shorter', () => {
    expect(numberLow('a', 2)).toBe(-1);
  });

  test('#04 => attached low compares lengths', () => {
    expect(numberAll.low('ab', 2)).toBe(0);
  });

  test('#05 => nested low compares lengths', () => {
    expect(compareAll.number.low('ab', 2)).toBe(0);
  });
});

describe('#05 => compare number main', () => {
  test('#01 => compares a number with a string', () => {
    expect(numberAll(2, 'ab')).toBe(1);
  });

  test('#02 => typed compares a number argument', () => {
    expect(numberTyped(2, 'abc')).toBe(1);
  });

  test('#03 => index compares a number argument', () => {
    expect(numberIndex(2, 'ab')).toBe(1);
  });

  test('#04 => attached number compares', () => {
    expect(compareAll.number(2, 'ab')).toBe(1);
  });
});
