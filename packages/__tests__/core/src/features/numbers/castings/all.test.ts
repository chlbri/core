import * as _castings from '@bemedev/core/lib/globals/castings';

const castings = _castings.numbers;

describe('#01 => castings', () => {
  test('#00 => is a function', () => expect(typeof castings).toBe('function'));
  test('#01 => returns the given number', () => expect(castings(42)).toBe(42));
  test('#02 => returns a negative number', () => expect(castings(-3)).toBe(-3));
});

describe('#02 => forceCast', () => {
  test('#01 => returns a number', () => expect(castings.forceCast(42)).toBe(42));

  test('#02 => returns a string', () => {
    expect(castings.forceCast('a')).toBe('a');
  });
});

describe('#03 => dynamic', () => {
  test('#01 => returns the given number', () => expect(castings.dynamic(7)).toBe(7));

  test('#02 => returns a number literal', () => {
    expect(castings.dynamic(1)).toBe(1);
  });
});

describe('#04 => is', () => {
  test('#01 => detects an integer', () => expect(castings.is(42)).toBe(true));
  test('#02 => detects a negative number', () => expect(castings.is(-1)).toBe(true));
  test('#03 => detects NaN', () => expect(castings.is(NaN)).toBe(true));
  test('#04 => rejects a string', () => expect(castings.is('42')).toBe(false));
  test('#05 => rejects a bigint', () => expect(castings.is(1n)).toBe(false));
});

describe('#05 => getString', () => {
  test('#01 => converts an integer', () =>
    expect(castings.getString(42)).toBe('42'));

  test('#02 => converts a decimal', () => {
    expect(castings.getString(3.5)).toBe('3.5');
  });

  test('#03 => converts a negative number', () => {
    expect(castings.getString(-7)).toBe('-7');
  });

  test('#04 => returns a string unchanged', () => {
    expect(castings.getString('abc')).toBe('abc');
  });
});

describe('#06 => digit', () => {
  const digit = castings.digit();

  test('#01 => returns the given digit', () => expect(digit(5)).toBe(5));
  test('#02 => is accepts 0', () => expect(digit.is(0)).toBe(true));
  test('#03 => is accepts 9', () => expect(digit.is(9)).toBe(true));
  test('#04 => is rejects 10', () => expect(digit.is(10)).toBe(false));

  test('#05 => is rejects a negative number', () => {
    expect(digit.is(-1)).toBe(false);
  });

  test('#06 => is rejects a numeric string', () => {
    expect(digit.is('5')).toBe(false);
  });
});

describe('#07 => type', () => {
  test('#01 => references the Number constructor', () => {
    expect(castings.type).toBe(Number);
  });

  test('#02 => coerces a numeric string', () => {
    expect(castings.type('42')).toBe(42);
  });

  test('#03 => coerces an empty input to 0', () => {
    expect(castings.type()).toBe(0);
  });

  test('#04 => coerces true to 1', () => {
    expect(castings.type(true)).toBe(1);
  });
});

describe('#08 => ZERO', () => {
  test('#01 => is 0', () => expect(castings.ZERO).toBe(0));

  test('#02 => is not negative zero', () =>
    expect(Object.is(castings.ZERO, -0)).toBe(false));
});

describe('#09 => ONE', () => {
  test('#01 => is 1', () => expect(castings.ONE).toBe(1));
  test('#02 => is a number', () => expect(typeof castings.ONE).toBe('number'));
});

describe('#10 => MINUS_1', () => {
  test('#01 => is -1', () => expect(castings.MINUS_1).toBe(-1));
  test('#02 => is negative', () => expect(castings.MINUS_1).toBeLessThan(0));
});

describe('#11 => bigint', () => {
  test('#01 => returns the given bigint', () =>
    expect(castings.bigint(1n)).toBe(1n));

  test('#02 => is detects a bigint', () =>
    expect(castings.bigint.is(1n)).toBe(true));

  test('#03 => is rejects a number', () =>
    expect(castings.bigint.is(1)).toBe(false));

  test('#04 => is rejects a numeric string', () => {
    expect(castings.bigint.is('1')).toBe(false);
  });
});
