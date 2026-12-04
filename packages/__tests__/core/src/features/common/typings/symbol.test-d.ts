import * as _typings from '@bemedev/core/lib/globals/typings';

const fn = _typings.common.symbol;

type Expected = {
  readonly forceCast: (_?: unknown) => symbol;
  readonly dynamic: <U extends symbol>(_?: U) => U;
  readonly is: <U>(_?: U) => U extends symbol ? true : false;
  readonly type: symbol;
} & ((_?: symbol) => symbol);

describe('#01 => typings symbol', () => {
  test('#01 => matches the expected type', () =>
    expectTypeOf(fn).branded.toEqualTypeOf<Expected>());

  test('#02 => main yields symbol', () =>
    expectTypeOf(fn(Symbol('a'))).toEqualTypeOf<symbol>());

  test('#03 => is accepts a symbol', () =>
    expectTypeOf(fn.is(Symbol('a'))).toEqualTypeOf<true>());

  test('#04 => is rejects a string', () =>
    expectTypeOf(fn.is('a')).toEqualTypeOf<false>());
});
