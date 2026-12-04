import fn from '#core/features/common/typings/index';

type Expected = {
  readonly forceCast: (_?: unknown) => unknown;
  readonly dynamic: <U extends unknown>(_?: U) => U;
  readonly is: <U>(_?: U) => U extends unknown ? true : false;
  readonly type: unknown;
} & ((_?: unknown) => unknown);

describe('#01 => typings index', () => {
  test('#01 => matches the unknown helper', () =>
    expectTypeOf(fn).branded.toEqualTypeOf<Expected>());

  test('#02 => main yields unknown', () =>
    expectTypeOf(fn()).toEqualTypeOf<unknown>());

  test('#03 => is accepts anything', () =>
    expectTypeOf(fn.is('a')).toEqualTypeOf<true>());

  test('#04 => type is unknown', () =>
    expectTypeOf(fn.type).toEqualTypeOf<unknown>());
});
