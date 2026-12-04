import * as _castings from '@bemedev/core/lib/globals/castings';

const fn = _castings.common.any;

type Expected = {
  readonly forceCast: (arg: unknown) => any;
  readonly dynamic: <U extends any>(arg: U) => U;
} & ((arg: any) => any);

describe('#01 => any cast', () => {
  test('#01 => matches the expected type', () =>
    expectTypeOf(fn).toMatchTypeOf<Expected>());

  test('#02 => main yields any', () => expectTypeOf(fn('a')).toEqualTypeOf<any>());

  test('#03 => forceCast yields any', () =>
    expectTypeOf(fn.forceCast(0)).toEqualTypeOf<any>());

  test('#04 => dynamic widens to number', () =>
    expectTypeOf(fn.dynamic(1)).toEqualTypeOf<number>());
});
