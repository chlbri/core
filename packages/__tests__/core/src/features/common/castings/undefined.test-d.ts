import fn from '#core/features/common/castings/undefined';

type Expected = {
  readonly forceCast: (arg: unknown) => undefined;
  readonly dynamic: <U extends undefined>(arg: U) => U;
  readonly is: (value?: unknown) => value is undefined;
} & ((arg: undefined) => undefined);

describe('#01 => undefined cast', () => {
  test('#01 => matches the expected type', () =>
    expectTypeOf(fn).branded.toEqualTypeOf<Expected>());

  test('#02 => main yields undefined', () =>
    expectTypeOf(fn(undefined)).toEqualTypeOf<undefined>());

  test('#03 => forceCast yields undefined', () =>
    expectTypeOf(fn.forceCast(0)).toEqualTypeOf<undefined>());

  test('#04 => is narrows to undefined', () =>
    expectTypeOf(fn.is).toEqualTypeOf<(value?: unknown) => value is undefined>());
});
