import { log10 } from '#core/features/functions/functions/log10';

describe('#00 => log10', () => {
  test('#01 => is a function', () => expect(typeof log10).toBe('function'));
  test('#02 => log10 of 1 is 0', () => expect(log10(1)).toBe(0));
  test('#03 => log10 of 100 is 2', () => expect(log10(100)).toBe(2));
  test('#04 => log10 of 1000 is 3', () => expect(log10(1000)).toBe(3));
  test('#05 => log10 of 0.1 is -1', () => expect(log10(0.1)).toBe(-1));
  test('#06 => log10 of 0.01 is -2', () => expect(log10(0.01)).toBe(-2));

  describe('#07 => toString', () => {
    test('#01 => formats a single digit', () => expect(log10.toString(5)).toBe('5'));

    test('#02 => pads to the target length', () =>
      expect(log10.toString(5, 10)).toBe('05'));

    test('#03 => pads nine', () => expect(log10.toString(9, 10)).toBe('09'));

    test('#04 => pads one to three digits', () =>
      expect(log10.toString(1, 100)).toBe('001'));

    test('#05 => keeps two-digit values', () =>
      expect(log10.toString(10, 10)).toBe('10'));

    test('#06 => throws for zero', () =>
      expect(() => log10.toString(0)).toThrow('-Infinity'));

    test('#07 => throws for zero length', () =>
      expect(() => log10.toString(5, 0)).toThrow('-Infinity'));

    test('#08 => throws for negative values', () =>
      expect(() => log10.toString(-1)).toThrow('-Infinity'));

    test('#09 => throws when value exceeds length', () =>
      expect(() => log10.toString(10, 5)).toThrow(
        'Value 10 is greater than length 5',
      ));
  });
});
