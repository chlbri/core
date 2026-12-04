import fn from '#core/features/common/castings/symbol/all';

type Expected = {
  readonly forceCast: (arg: unknown) => symbol;
  readonly dynamic: <U extends symbol>(arg: U) => U;
  readonly is: (value?: unknown) => value is symbol;
} & ((arg: symbol) => symbol);

describe('#01 => symbol all', () => {
  test('#01 => matches the expected type', () =>
    expectTypeOf(fn).branded.toEqualTypeOf<Expected>());

  test('#02 => is narrows to symbol', () =>
    expectTypeOf(fn.is).toEqualTypeOf<(value?: unknown) => value is symbol>());

  test('#03 => main yields symbol', () =>
    expectTypeOf(fn(Symbol('a'))).toEqualTypeOf<symbol>());
});
