import fn from '#core/features/common/castings/identity';

describe('#01 => identity cast', () => {
  test('#01 => matches the generic signature', () =>
    expectTypeOf(fn).toEqualTypeOf<<T, R = T>(a: T) => R>());

  test('#02 => returns the input type by default', () =>
    expectTypeOf(fn('a')).toEqualTypeOf<string>());

  test('#03 => lets the caller choose the result', () =>
    expectTypeOf(fn<string, 'a'>('a')).toEqualTypeOf<'a'>());
});
