import * as _typings from '@bemedev/core/lib/globals/typings';

const fn = _typings.common.identity;

describe('#01 => typings identity', () => {
  test('#01 => matches the identity signature', () =>
    expectTypeOf(fn).toEqualTypeOf<<T>(_?: T) => T>());

  test('#02 => captures a string', () =>
    expectTypeOf(fn('a')).toEqualTypeOf<string>());

  test('#03 => explicit literal is kept', () =>
    expectTypeOf(fn<1>()).toEqualTypeOf<1>());

  test('#04 => no argument is unknown', () =>
    expectTypeOf(fn()).toEqualTypeOf<unknown>());
});
