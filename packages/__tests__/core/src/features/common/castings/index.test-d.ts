import * as _castings from '@bemedev/core/lib/globals/castings';

const fn = _castings.common;

type Expected = {
  readonly forceCast: (arg: unknown) => unknown;
  readonly dynamic: <U extends unknown>(arg: U) => U;
} & ((arg: unknown) => unknown);

describe('#01 => base cast', () => {
  test('#01 => matches the expected type', () =>
    expectTypeOf(fn).toMatchTypeOf<Expected>());

  test('#02 => main yields unknown', () =>
    expectTypeOf(fn('a')).toEqualTypeOf<unknown>());

  test('#03 => forceCast yields unknown', () =>
    expectTypeOf(fn.forceCast(0)).toEqualTypeOf<unknown>());

  test('#04 => dynamic widens to number', () =>
    expectTypeOf(fn.dynamic(1)).toEqualTypeOf<number>());
});
