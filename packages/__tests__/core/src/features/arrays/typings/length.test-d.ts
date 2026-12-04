import length from '#core/features/arrays/typings/length';

describe('#01 => typings length', () => {
  test('#01 => three-element tuple', () =>
    expectTypeOf(length([1, 2, 3])).toEqualTypeOf<3>());

  test('#02 => empty tuple', () => expectTypeOf(length([])).toEqualTypeOf<0>());

  test('#03 => two-element tuple', () =>
    expectTypeOf(length(['a', 'b'])).toEqualTypeOf<2>());
});
