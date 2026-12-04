import * as _typings from '@bemedev/core/lib/globals/typings';

const is = _typings.objects.omit.const.is;

describe('#01 => typings omit const is', () => {
  test('#01 => returns a boolean', () =>
    expectTypeOf(is({ a: 1, b: 2 }, 'a')<{ b: 2 }>({ b: 2 })).toEqualTypeOf<true>());

  test('#02 => returns a boolean without keys', () =>
    expectTypeOf(is({ a: 1 })<{ a: 1 }>({ a: 1 })).toEqualTypeOf<true>());

  test('#03 => returns a boolean for a literal object', () =>
    expectTypeOf(is({ a: 1 } as const, 'a')<{}>({})).toEqualTypeOf<true>());
});
