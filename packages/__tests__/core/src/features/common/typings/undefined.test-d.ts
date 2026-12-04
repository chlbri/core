import * as _typings from '@bemedev/core/lib/globals/typings';

const fn = _typings.common.undefined;

type Expected = {
  readonly forceCast: (_?: unknown) => undefined;
  readonly dynamic: <U extends undefined>(_?: U) => U;
  readonly is: <U>(_?: U) => U extends undefined ? true : false;
  readonly type: undefined;
} & ((_?: undefined) => undefined);

describe('#01 => typings undefined', () => {
  test('#01 => matches the expected type', () =>
    expectTypeOf(fn).branded.toEqualTypeOf<Expected>());

  test('#02 => main yields undefined', () =>
    expectTypeOf(fn()).toEqualTypeOf<undefined>());

  test('#03 => is accepts undefined', () =>
    expectTypeOf(fn.is(undefined)).toEqualTypeOf<true>());

  test('#04 => is rejects null', () =>
    expectTypeOf(fn.is(null)).toEqualTypeOf<false>());
});
