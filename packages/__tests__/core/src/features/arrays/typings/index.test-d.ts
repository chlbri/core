import index from '@bemedev/core/lib/features/arrays/typings/index';

describe('#01 => typings index', () => {
  test('#01 => collects element types into an array', () =>
    expectTypeOf(index<[1, 2, 3]>(1, 2, 3)).toEqualTypeOf<(1 | 2 | 3)[]>());

  test('#02 => infers a string array', () =>
    expectTypeOf(index('a', 'b')).toEqualTypeOf<string[]>());

  test('#03 => returns a mutable array', () =>
    expectTypeOf(index<readonly [1, 2]>(1, 2)).toEqualTypeOf<(1 | 2)[]>());
});
