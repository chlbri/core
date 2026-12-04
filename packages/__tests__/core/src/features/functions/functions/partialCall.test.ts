import { partialCall } from '#core/features/functions/functions/partialCall';

describe('#00 => partialCall', () => {
  const add = (a: number, b: number) => a + b;
  const concat = (sep: string, ...items: string[]) => items.join(sep);

  test('#01 => is a function', () => expect(typeof partialCall).toBe('function'));

  test('#02 => fixes the first argument', () =>
    expect(partialCall<typeof add, readonly [number]>(add, 1)(2)).toBe(3));

  test('#03 => fixes all arguments', () =>
    expect(partialCall<typeof add, readonly [number, number]>(add, 1, 2)()).toBe(3));
  test('#04 => fixes no argument', () => expect(partialCall(add)(1, 2)).toBe(3));

  describe('#05 => low', () => {
    test('#01 => fixes the first argument', () =>
      expect(partialCall.low(add, 1)(2)).toBe(3));

    test('#02 => fixes all arguments', () =>
      expect(partialCall.low(add, 1, 2)()).toBe(3));
  });

  describe('#06 => paramArray', () => {
    test('#01 => fixes a head argument', () =>
      expect(partialCall.paramArray(concat, ',')('a', 'b')).toBe('a,b'));

    test('#02 => joins the remaining items', () =>
      expect(partialCall.paramArray(concat, '-')('a', 'b', 'c')).toBe('a-b-c'));
  });

  describe('#07 => array', () => {
    test('#01 => fixes a head argument', () =>
      expect(partialCall.array(concat, ',')('a', 'b')).toBe('a,b'));

    test('#02 => joins the remaining items', () =>
      expect(partialCall.array(concat, '-')('a', 'b', 'c')).toBe('a-b-c'));
  });

  describe('#08 => typed', () => {
    test('#01 => fixes the first argument', () =>
      expect(partialCall.typed<typeof add, readonly [number]>(add, 1)(2)).toBe(3));

    test('#02 => fixes all arguments', () =>
      expect(
        partialCall.typed<typeof add, readonly [number, number]>(add, 1, 2)(),
      ).toBe(3));
  });

  describe('#09 => build', () => {
    test('#01 => fixes the first argument', () =>
      expect(partialCall.build<typeof add, readonly [number]>(add, 1)(2)).toBe(3));

    test('#02 => fixes all arguments', () =>
      expect(
        partialCall.build<typeof add, readonly [number, number]>(add, 1, 2)(),
      ).toBe(3));

    test('#03 => fixes no argument', () =>
      expect(partialCall.build(add)(1, 2)).toBe(3));
  });
});
