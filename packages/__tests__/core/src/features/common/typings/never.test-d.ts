import * as _typings from '@bemedev/core/lib/globals/typings';

const fn = _typings.common.never;

type Expected = {
  readonly forceCast: (_?: unknown) => never;
  readonly dynamic: <U extends never>(_?: U) => U;
  readonly is: <U>(_?: U) => U extends never ? true : false;
  readonly type: never;
} & ((_?: never) => never);

describe('#01 => typings never', () => {
  test('#01 => matches the expected type', () =>
    expectTypeOf(fn).branded.toEqualTypeOf<Expected>());

  test('#02 => main yields never', () => expectTypeOf(fn()).toEqualTypeOf<never>());

  test('#03 => forceCast yields never', () =>
    expectTypeOf(fn.forceCast(0)).toEqualTypeOf<never>());

  test('#04 => is rejects a string', () =>
    expectTypeOf(fn.is('a')).toEqualTypeOf<false>());
});
