import * as _typings from '@bemedev/core/lib/globals/typings';

const fn = _typings.common.const;

describe('#01 => typings const', () => {
  test('#01 => matches the const signature', () =>
    expectTypeOf(fn).toEqualTypeOf<<const T>(_?: T) => T>());

  test('#02 => captures a string literal', () =>
    expectTypeOf(fn('a')).toEqualTypeOf<'a'>());

  test('#03 => captures an object literal', () =>
    expectTypeOf(fn({ a: 1 })).toEqualTypeOf<{ readonly a: 1 }>());

  test('#04 => captures a number literal', () =>
    expectTypeOf(fn(1)).toEqualTypeOf<1>());
});
