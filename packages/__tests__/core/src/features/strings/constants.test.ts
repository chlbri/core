import {
  DEFAULT_DELIMITER,
  ENGLISH_LETTERS,
} from '#core/features/strings/constants';

describe('#01 => ENGLISH_LETTERS', () => {
  test('#01 => has 26 entries', () => expect(ENGLISH_LETTERS).toHaveLength(26));
  test('#02 => starts with "a"', () => expect(ENGLISH_LETTERS[0]).toBe('a'));
  test('#03 => ends with "z"', () => expect(ENGLISH_LETTERS[25]).toBe('z'));
  test('#04 => contains "m"', () => expect(ENGLISH_LETTERS).toContain('m'));

  test('#05 => contains no uppercase letter', () =>
    expect(ENGLISH_LETTERS).not.toContain('A'));
});

describe('#02 => DEFAULT_DELIMITER', () => {
  test('#01 => is a dot', () => expect(DEFAULT_DELIMITER).toBe('.'));
  test('#02 => has one character', () => expect(DEFAULT_DELIMITER).toHaveLength(1));
});
