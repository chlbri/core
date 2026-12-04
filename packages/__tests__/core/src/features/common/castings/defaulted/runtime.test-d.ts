import * as _castings from '@bemedev/core/lib/globals/castings';

const fn = _castings.common.defaulted;

describe('#01 => defaulted runtime', () => {
  test('#01 => yields NonN of a plain value', () =>
    expectTypeOf(fn('a' as string, 'b')).toEqualTypeOf<string>());

  test('#02 => yields NonN of a number', () =>
    expectTypeOf(fn(1 as number, 2)).toEqualTypeOf<number>());

  test('#03 => nullable input yields any', () =>
    expectTypeOf(fn(undefined as string | undefined, 'x')).toEqualTypeOf<any>());

  test('#04 => null input yields any', () =>
    expectTypeOf(fn(null as null, 'x')).toEqualTypeOf<any>());

  test('#05 => literal input is kept', () =>
    expectTypeOf(fn('a' as 'a', 'a')).toEqualTypeOf<'a'>());
});
