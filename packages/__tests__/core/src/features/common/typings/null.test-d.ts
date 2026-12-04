import fn from '#core/features/common/typings/null';

type Expected = {
  readonly forceCast: (_?: unknown) => null;
  readonly dynamic: <U extends null>(_?: U) => U;
  readonly is: <U>(_?: U) => U extends null ? true : false;
  readonly type: null;
} & ((_?: null) => null);

describe('#01 => typings null', () => {
  test('#01 => matches the expected type', () =>
    expectTypeOf(fn).branded.toEqualTypeOf<Expected>());

  test('#02 => main yields null', () => expectTypeOf(fn()).toEqualTypeOf<null>());

  test('#03 => is accepts null', () =>
    expectTypeOf(fn.is(null)).toEqualTypeOf<true>());

  test('#04 => is rejects a string', () =>
    expectTypeOf(fn.is('a')).toEqualTypeOf<false>());
});
