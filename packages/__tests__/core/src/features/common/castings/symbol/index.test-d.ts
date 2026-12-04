import * as _castings from '@bemedev/core/lib/globals/castings';

const fn = _castings.common.symbol;

type Expected = {
  readonly forceCast: (arg: unknown) => symbol;
  readonly dynamic: <U extends symbol>(arg: U) => U;
} & ((arg: symbol) => symbol);

describe('#01 => symbol cast', () => {
  test('#01 => matches the expected type', () =>
    expectTypeOf(fn).toExtend<Expected>());

  test('#02 => main yields symbol', () =>
    expectTypeOf(fn(Symbol('a'))).toEqualTypeOf<symbol>());

  test('#03 => forceCast yields symbol', () =>
    expectTypeOf(fn.forceCast(0)).toEqualTypeOf<symbol>());

  test('#04 => dynamic keeps symbol', () =>
    expectTypeOf(fn.dynamic(Symbol('a'))).toEqualTypeOf<symbol>());
});
