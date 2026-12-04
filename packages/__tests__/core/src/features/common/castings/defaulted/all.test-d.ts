import fn from '#core/features/common/castings/defaulted/all';

describe('#01 => defaulted all', () => {
  test('#01 => main yields NonN of a plain value', () =>
    expectTypeOf(fn('a' as string, 'b')).toEqualTypeOf<string>());

  test('#02 => runtime yields any for nullable input', () =>
    expectTypeOf(
      fn.runtime(undefined as string | undefined, 'x'),
    ).toEqualTypeOf<any>());

  test('#03 => typings yields the fallback type', () =>
    expectTypeOf(
      fn.typings(undefined as string | undefined, 'x'),
    ).toEqualTypeOf<'x'>());
});
