import * as _typings from '@bemedev/core/lib/globals/typings';

const fn = _typings.common.date;

type Expected = {
  readonly forceCast: (_?: unknown) => Date;
  readonly dynamic: <U extends Date>(_?: U) => U;
  readonly is: <U>(_?: U) => U extends Date ? true : false;
  readonly type: Date;
} & ((_?: Date) => Date);

describe('#01 => typings date', () => {
  test('#01 => matches the expected type', () =>
    expectTypeOf(fn).branded.toEqualTypeOf<Expected>());

  test('#02 => main yields Date', () =>
    expectTypeOf(fn(new Date())).toEqualTypeOf<Date>());

  test('#03 => is accepts a Date', () =>
    expectTypeOf(fn.is(new Date())).toEqualTypeOf<true>());

  test('#04 => is rejects a string', () =>
    expectTypeOf(fn.is('a')).toEqualTypeOf<false>());
});
