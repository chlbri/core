import fn from '#core/features/common/castings/index';

type Expected = {
  readonly forceCast: (arg: unknown) => unknown;
  readonly dynamic: <U extends unknown>(arg: U) => U;
} & ((arg: unknown) => unknown);

describe('#01 => base cast', () => {
  test('#01 => matches the expected type', () =>
    expectTypeOf(fn).branded.toEqualTypeOf<Expected>());

  test('#02 => main yields unknown', () =>
    expectTypeOf(fn('a')).toEqualTypeOf<unknown>());

  test('#03 => forceCast yields unknown', () =>
    expectTypeOf(fn.forceCast(0)).toEqualTypeOf<unknown>());

  test('#04 => dynamic widens to number', () =>
    expectTypeOf(fn.dynamic(1)).toEqualTypeOf<number>());
});
