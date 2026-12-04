import * as _castings from '@bemedev/core/lib/globals/castings';

const fn = _castings.common.date;

type Expected = {
  readonly forceCast: (arg: unknown) => Date;
  readonly dynamic: <U extends Date>(arg: U) => U;
} & ((arg: Date) => Date);

describe('#01 => date cast', () => {
  test('#01 => matches the expected type', () =>
    expectTypeOf(fn).toExtend<Expected>());

  test('#02 => main yields Date', () =>
    expectTypeOf(fn(new Date())).toEqualTypeOf<Date>());

  test('#03 => forceCast yields Date', () =>
    expectTypeOf(fn.forceCast(0)).toEqualTypeOf<Date>());

  test('#04 => dynamic keeps Date', () =>
    expectTypeOf(fn.dynamic(new Date())).toEqualTypeOf<Date>());
});
