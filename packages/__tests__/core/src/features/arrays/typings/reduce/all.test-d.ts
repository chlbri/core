import reduce from '#core/features/arrays/typings/reduce/all';

describe('#01 => typings reduce aggregate', () => {
  describe('#01 => callable', () => {
    test('#01 => extracts the element type', () =>
      expectTypeOf(reduce([1, 2])).toEqualTypeOf<number>());

    test('#02 => keeps a non-array type', () =>
      expectTypeOf(reduce('a')).toEqualTypeOf<string>());
  });

  describe('#02 => deep', () => {
    test('#01 => unwraps nested arrays', () =>
      expectTypeOf(reduce.deep([[[true]]])).toEqualTypeOf<boolean>());

    test('#02 => unwraps one level', () =>
      expectTypeOf(reduce.deep(['a'])).toEqualTypeOf<string>());
  });
});
