import * as _typings from '@bemedev/core/lib/globals/typings';

const fn = _typings.common.unknown;

type Expected = {
  readonly forceCast: (_?: unknown) => unknown;
  readonly dynamic: <U extends unknown>(_?: U) => U;
  readonly is: <U>(_?: U) => U extends unknown ? true : false;
  readonly type: unknown;
} & ((_?: unknown) => unknown);

describe('#01 => typings unknown', () => {
  test('#01 => matches the expected type', () =>
    expectTypeOf(fn).branded.toEqualTypeOf<Expected>());

  test('#02 => main yields unknown', () =>
    expectTypeOf(fn('a')).toEqualTypeOf<unknown>());

  test('#03 => dynamic widens to number', () =>
    expectTypeOf(fn.dynamic(1)).toEqualTypeOf<number>());
});
