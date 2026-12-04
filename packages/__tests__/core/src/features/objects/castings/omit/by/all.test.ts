import by from '#core/features/objects/castings/omit/by/all';

describe('#01 => omit by aggregate', () => {
  describe('#01 => callable', () => {
    test('#01 => removes a value', () =>
      expect(by({ a: 1, b: 2 }, 1)).toEqual({ b: 2 }));

    test('#02 => keeps the values without matches', () =>
      expect(by({ a: 1 })).toEqual({ a: 1 }));
  });

  describe('#02 => is', () => {
    test('#01 => returns true without values', () =>
      expect(by.is({ a: 1 })).toBe(true));

    test('#02 => returns false with a match', () =>
      expect(by.is({ a: 1 }, 1)).toBe(false));
  });
});
