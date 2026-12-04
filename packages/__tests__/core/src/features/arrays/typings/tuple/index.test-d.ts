import tuple from '#core/features/arrays/typings/tuple/index';

describe('#01 => typings tuple', () => {
  test('#01 => captures a tuple', () =>
    expectTypeOf(tuple(1, 'a')).toEqualTypeOf<readonly [1, 'a']>());

  test('#02 => captures an empty tuple', () =>
    expectTypeOf(tuple()).toEqualTypeOf<readonly []>());

  test('#03 => captures three literals', () =>
    expectTypeOf(tuple('a', 'b', 'c')).toEqualTypeOf<readonly ['a', 'b', 'c']>());
});
