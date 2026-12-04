import * as _castings from '@bemedev/core/lib/globals/castings';

const fn = _castings.common.null;

type Expected = {
  readonly forceCast: (arg: unknown) => null;
  readonly dynamic: <U extends null>(arg: U) => U;
  readonly is: (value?: unknown) => value is null;
} & ((arg: null) => null);

describe('#01 => null cast', () => {
  test('#01 => matches the expected type', () =>
    expectTypeOf(fn).branded.toEqualTypeOf<Expected>());

  test('#02 => main yields null', () =>
    expectTypeOf(fn(null)).toEqualTypeOf<null>());

  test('#03 => forceCast yields null', () =>
    expectTypeOf(fn.forceCast(0)).toEqualTypeOf<null>());

  test('#04 => is narrows to null', () =>
    expectTypeOf(fn.is).toEqualTypeOf<(value?: unknown) => value is null>());
});
