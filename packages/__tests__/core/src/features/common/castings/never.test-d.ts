import * as _castings from '@bemedev/core/lib/globals/castings';

const fn = _castings.common.never;

type Expected = {
  readonly forceCast: (arg: unknown) => never;
  readonly dynamic: <U extends never>(arg: U) => U;
  readonly is: (value?: unknown) => value is ErrorConstructor;
} & ((arg: never) => never);

describe('#01 => never cast', () => {
  test('#01 => matches the expected type', () =>
    expectTypeOf(fn).branded.toEqualTypeOf<Expected>());

  test('#02 => forceCast yields never', () =>
    expectTypeOf(fn.forceCast(0)).toEqualTypeOf<never>());

  test('#03 => is narrows to ErrorConstructor', () =>
    expectTypeOf(fn.is).toEqualTypeOf<
      (value?: unknown) => value is ErrorConstructor
    >());

  test('#04 => dynamic keeps never', () =>
    expectTypeOf(fn.dynamic(null as never)).toEqualTypeOf<never>());
});
