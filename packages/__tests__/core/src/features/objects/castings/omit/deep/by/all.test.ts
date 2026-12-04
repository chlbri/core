import by from '#core/features/objects/castings/omit/deep/by/all';

describe('#01 => omit deep by aggregate', () => {
  describe('#01 => callable', () => {
    test('#01 => removes a nested value', () =>
      expect(by({ a: 1, n: { b: 1 } }, 1)).toEqual({ n: {} }));

    test('#02 => returns a copy without values', () =>
      expect(by({ a: 1 })).toEqual({ a: 1 }));
  });

  describe('#02 => is', () => {
    test('#01 => returns true without values', () =>
      expect(by.is({ a: 1 })).toBe(true));

    test('#02 => returns false with a nested match', () =>
      expect(by.is({ n: { a: 1 } }, 1)).toBe(false));
  });
});
