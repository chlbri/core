import lettersAll from '#core/features/strings/castings/letters/all';
import lettersIndex from '#core/features/strings/castings/letters/index';
import lettersIs from '#core/features/strings/castings/letters/is';
import lettersLower from '#core/features/strings/castings/letters/lower';
import lettersUpper from '#core/features/strings/castings/letters/upper';

describe('#01 => letters main', () => {
  test('#00 => is a function', () => expect(typeof lettersAll).toBe('function'));

  test('#01 => returns a lowercase letter', () => {
    expect(lettersAll('a')).toBe('a');
  });

  test('#02 => returns an uppercase letter', () => {
    expect(lettersAll('A')).toBe('A');
  });

  test('#03 => forceCast returns a word', () => {
    expect(lettersAll.forceCast('abc')).toBe('abc');
  });

  test('#04 => index returns a letter', () => {
    expect(lettersIndex('b')).toBe('b');
  });
});

describe('#02 => letters is', () => {
  test('#01 => accepts a lowercase word', () => {
    expect(lettersIs('abc')).toBe(true);
  });

  test('#02 => accepts an uppercase word', () => {
    expect(lettersIs('ABC')).toBe(true);
  });

  test('#03 => accepts a mixed-case word', () => {
    expect(lettersIs('aBcD')).toBe(true);
  });

  test('#04 => rejects an empty string', () => {
    expect(lettersIs('')).toBe(false);
  });

  test('#05 => rejects a digit', () => expect(lettersIs('ab1')).toBe(false));
  test('#06 => rejects a number', () => expect(lettersIs(42)).toBe(false));
  test('#07 => rejects null', () => expect(lettersIs(null)).toBe(false));

  test('#08 => attached is accepts a word', () => {
    expect(lettersAll.is('abc')).toBe(true);
  });
});

describe('#03 => letters lower', () => {
  test('#01 => returns a lowercase letter', () => {
    expect(lettersLower('a')).toBe('a');
  });

  test('#02 => forceCast returns a word', () => {
    expect(lettersLower.forceCast('abc')).toBe('abc');
  });

  test('#03 => is accepts lowercase', () => {
    expect(lettersLower.is('abc')).toBe(true);
  });

  test('#04 => is rejects uppercase', () => {
    expect(lettersLower.is('ABC')).toBe(false);
  });

  test('#05 => is rejects a digit', () => {
    expect(lettersLower.is('ab1')).toBe(false);
  });

  test('#06 => attached lower.is accepts lowercase', () => {
    expect(lettersAll.lower.is('abc')).toBe(true);
  });
});

describe('#04 => letters upper', () => {
  test('#01 => returns an uppercase letter', () => {
    expect(lettersUpper('A')).toBe('A');
  });

  test('#02 => forceCast returns a word', () => {
    expect(lettersUpper.forceCast('ABC')).toBe('ABC');
  });

  test('#03 => is accepts uppercase', () => {
    expect(lettersUpper.is('ABC')).toBe(true);
  });

  test('#04 => is rejects lowercase', () => {
    expect(lettersUpper.is('abc')).toBe(false);
  });

  test('#05 => is rejects a digit', () => {
    expect(lettersUpper.is('AB1')).toBe(false);
  });

  test('#06 => attached upper.is accepts uppercase', () => {
    expect(lettersAll.upper.is('ABC')).toBe(true);
  });
});
