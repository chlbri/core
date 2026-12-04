import * as _castings from '@bemedev/core/lib/globals/castings';

const base = _castings.strings;

Object.defineProperty(base, 'length', {
  configurable: true,
  value: base.length,
  writable: true,
});

const { castings } = await import('#core/features/strings/castings/all');

describe('#01 => main', () => {
  test('#00 => is a function', () => expect(typeof castings).toBe('function'));

  test('#01 => returns the given string', () => {
    expect(castings('abc')).toBe('abc');
  });

  test('#02 => returns an empty string', () => {
    expect(castings('')).toBe('');
  });

  test('#03 => forceCast returns any value', () => {
    expect(castings.forceCast(42)).toBe(42);
  });

  test('#04 => dynamic returns a string', () => {
    expect(castings.dynamic('abc')).toBe('abc');
  });
});

describe('#02 => is', () => {
  test('#01 => accepts a string', () => expect(castings.is('a')).toBe(true));
  test('#02 => rejects a number', () => expect(castings.is(1)).toBe(false));
});

describe('#03 => instance', () => {
  test('#01 => accepts a String wrapper', () => {
    expect(castings.instance.is(new String('x'))).toBe(true);
  });

  test('#02 => rejects a primitive string', () => {
    expect(castings.instance.is('x')).toBe(false);
  });
});

describe('#04 => type', () => {
  test('#01 => references String', () => expect(castings.type).toBe(String));
  test('#02 => coerces a number', () => expect(castings.type(42)).toBe('42'));
});

describe('#05 => startsWith and endsWith', () => {
  test('#01 => startsWith detects a prefix', () => {
    expect(castings.startsWith('abc', 'ab')).toBe(true);
  });

  test('#02 => startsWith rejects a prefix', () => {
    expect(castings.startsWith('abc', 'bc')).toBe(false);
  });

  test('#03 => endsWith detects a suffix', () => {
    expect(castings.endsWith('abc', 'bc')).toBe(true);
  });

  test('#04 => endsWith rejects a suffix', () => {
    expect(castings.endsWith('abc', 'ab')).toBe(false);
  });
});

describe('#06 => includes and contains', () => {
  test('#01 => includes finds a segment', () => {
    expect(castings.includes('abc', 'b')).toBe(true);
  });

  test('#02 => includes rejects a segment', () => {
    expect(castings.includes('abc', 'z')).toBe(false);
  });

  test('#03 => contains finds a segment', () => {
    expect(castings.contains('abc', 'bc')).toBe(true);
  });

  test('#04 => contains rejects a segment', () => {
    expect(castings.contains('abc', 'z')).toBe(false);
  });
});

describe('#07 => case helpers', () => {
  test('#01 => toLowerCase lowercases', () => {
    expect(castings.toLowerCase('ABC')).toBe('abc');
  });

  test('#02 => toUpperCase uppercases', () => {
    expect(castings.toUpperCase('abc')).toBe('ABC');
  });
});

describe('#08 => letters', () => {
  test('#01 => returns a letter', () => {
    expect(castings.letters('a')).toBe('a');
  });

  test('#02 => forceCast returns a word', () => {
    expect(castings.letters.forceCast('abc')).toBe('abc');
  });

  test('#03 => is accepts a word', () => {
    expect(castings.letters.is('abc')).toBe(true);
  });

  test('#04 => lower.is accepts lowercase', () => {
    expect(castings.letters.lower.is('abc')).toBe(true);
  });

  test('#05 => upper.is accepts uppercase', () => {
    expect(castings.letters.upper.is('ABC')).toBe(true);
  });
});

describe('#09 => add', () => {
  test('#01 => wraps a value', () => {
    expect(castings.add('abc', '[', ']')).toBe('[abc]');
  });

  test('#02 => returns the value by default', () => {
    expect(castings.add('abc')).toBe('abc');
  });
});

describe('#10 => join', () => {
  test('#01 => joins with a separator', () => {
    expect(castings.join('-', 'a', 'b')).toBe('a-b');
  });

  test('#02 => joins strings with a space', () => {
    expect(castings.join(' ', 'a', 'b')).toBe('a b');
  });
});

describe('#11 => splitBy', () => {
  test('#01 => splits on the default dot', () => {
    expect(castings.splitBy('a.b')).toEqual(['a', 'b']);
  });

  test('#02 => splits on a custom separator', () => {
    expect(castings.splitBy('a-b', '-')).toEqual(['a', 'b']);
  });
});

describe('#12 => DEFAULT_DELIMITER', () => {
  test('#01 => is a dot', () => {
    expect(castings.DEFAULT_DELIMITER).toBe('.');
  });

  test('#02 => has one character', () => {
    expect(castings.DEFAULT_DELIMITER).toHaveLength(1);
  });
});

describe('#13 => length', () => {
  test('#01 => reads the length', () => {
    expect(castings.length('abc')).toBe(3);
  });

  test('#02 => low reads the length', () => {
    expect(castings.length.low('abcd')).toBe(4);
  });
});

describe('#14 => concat', () => {
  test('#01 => concatenates values', () => {
    expect(castings.concat('a', 'b')).toBe('ab');
  });

  test('#02 => withSeparator joins values', () => {
    expect(castings.concat.withSeparator('-', 'a', 'b')).toBe('a-b');
  });

  test('#03 => number repeats a string', () => {
    expect(castings.concat.number('ab', 2)).toBe('abab');
  });
});
