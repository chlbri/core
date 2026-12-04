import * as _castings from '@bemedev/core/lib/globals/castings';

const fn = _castings.common.date;

type Expected = {
  readonly forceCast: (arg: unknown) => Date;
  readonly dynamic: <U extends Date>(arg: U) => U;
  readonly is: (value?: unknown) => value is DateConstructor;
} & ((arg: Date) => Date);

describe('#01 => date all', () => {
  test('#01 => matches the expected type', () =>
    expectTypeOf(fn).branded.toEqualTypeOf<Expected>());

  test('#02 => is narrows to DateConstructor', () =>
    expectTypeOf(fn.is).toEqualTypeOf<
      (value?: unknown) => value is DateConstructor
    >());

  test('#03 => main yields Date', () =>
    expectTypeOf(fn(new Date())).toEqualTypeOf<Date>());
});
