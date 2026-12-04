import { DIGITS } from '#core/features/numbers/constants';

describe('#01 => DIGITS', () => {
  test('#00 => has ten elements', () => expect(DIGITS).toHaveLength(10));

  test('#01 => equals the decimal digits in order', () => {
    expect(DIGITS).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]);
  });

  test('#02 => starts with 0', () => expect(DIGITS[0]).toBe(0));
  test('#03 => ends with 9', () => expect(DIGITS[9]).toBe(9));
});
