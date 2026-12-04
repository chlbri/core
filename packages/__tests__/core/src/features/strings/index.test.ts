import base from '#core/features/strings/castings/index';

Object.defineProperty(base, 'length', {
  configurable: true,
  value: base.length,
  writable: true,
});

const strings = await import('#core/features/strings');

describe('#01 => exports', () => {
  test('#01 => castings is a function', () =>
    expect(typeof strings.castings).toBe('function'));

  test('#02 => CONSTANTS is an object', () =>
    expect(typeof strings.CONSTANTS).toBe('object'));

  test('#03 => typings is a function', () =>
    expect(typeof strings.typings).toBe('function'));
});

describe('#02 => castings', () => {
  test('#01 => returns the given string', () => {
    expect(strings.castings('abc')).toBe('abc');
  });

  test('#02 => lowercases through the aggregate', () => {
    expect(strings.castings.toLowerCase('ABC')).toBe('abc');
  });
});

describe('#03 => CONSTANTS', () => {
  test('#01 => exposes DEFAULT_DELIMITER', () => {
    expect(strings.CONSTANTS.DEFAULT_DELIMITER).toBe('.');
  });

  test('#02 => exposes ENGLISH_LETTERS', () => {
    expect(strings.CONSTANTS.ENGLISH_LETTERS).toHaveLength(26);
  });
});

describe('#04 => typings', () => {
  test('#01 => returns undefined at runtime', () => {
    expect(strings.typings('abc')).toBeUndefined();
  });

  test('#02 => getLength returns undefined at runtime', () => {
    expect(strings.typings.getLength('abc')).toBeUndefined();
  });
});
