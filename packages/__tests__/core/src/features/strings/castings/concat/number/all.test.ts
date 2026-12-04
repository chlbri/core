import numberAll from '#core/features/strings/castings/concat/number/all';
import numberChar from '#core/features/strings/castings/concat/number/char';
import numberIndex from '#core/features/strings/castings/concat/number/index';
import numberLow from '#core/features/strings/castings/concat/number/low';
import numberTyped from '#core/features/strings/castings/concat/number/typed';

describe('#01 => number main', () => {
  test('#00 => is a function', () => expect(typeof numberAll).toBe('function'));

  test('#01 => repeats a string', () => {
    expect(numberAll('z', 3)).toBe('zzz');
  });

  test('#02 => repeats a multi-character string', () => {
    expect(numberAll('ab', 2)).toBe('abab');
  });

  test('#03 => repeats zero times', () => {
    expect(numberAll('ab', 0)).toBe('');
  });

  test('#04 => repeats with a separator', () => {
    expect(numberAll('ab', 2, '-')).toBe('ab-ab');
  });
});

describe('#02 => number low', () => {
  test('#01 => repeats a number', () => {
    expect(numberLow(2, 3)).toBe('222');
  });

  test('#02 => repeats a two-digit number', () => {
    expect(numberLow(11, 3)).toBe('111111');
  });

  test('#03 => inserts the separator', () => {
    expect(numberLow(11, 3, '-')).toBe('11-11-11');
  });

  test('#04 => handles a zero count', () => {
    expect(numberLow(2, 0)).toBe('');
  });
});

describe('#03 => number entry points', () => {
  test('#01 => typed repeats a string', () => {
    expect(numberTyped('ab', 2)).toBe('abab');
  });

  test('#02 => char repeats a character', () => {
    expect(numberChar('x', 4)).toBe('xxxx');
  });

  test('#03 => index repeats a string', () => {
    expect(numberIndex('y', 2)).toBe('yy');
  });

  test('#04 => attached low repeats a number', () => {
    expect(numberAll.low(4, 2)).toBe('44');
  });

  test('#05 => attached typed repeats a string', () => {
    expect(numberAll.typed('cd', 2)).toBe('cdcd');
  });

  test('#06 => attached char repeats a character', () => {
    expect(numberAll.char('q', 2)).toBe('qq');
  });

  test('#07 => attached char inserts a separator', () => {
    expect(numberAll.char('q', 2, '|')).toBe('q|q');
  });
});
