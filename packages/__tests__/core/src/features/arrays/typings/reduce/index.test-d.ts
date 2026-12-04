import reduce from '#core/features/arrays/typings/reduce/index';

describe('#01 => typings reduce', () => {
  test('#01 => extracts a number from an array', () =>
    expectTypeOf(reduce([1, 2, 3])).toEqualTypeOf<number>());

  test('#02 => extracts a string from a value', () =>
    expectTypeOf(reduce('a')).toEqualTypeOf<string>());

  test('#03 => extracts a boolean from an array', () =>
    expectTypeOf(reduce([true, false])).toEqualTypeOf<boolean>());
});
