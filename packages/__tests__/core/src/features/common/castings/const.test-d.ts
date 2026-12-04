import * as _castings from '@bemedev/core/lib/globals/castings';

const fn = _castings.common.const;

describe('#01 => const cast', () => {
  test('#01 => keeps a string literal', () =>
    expectTypeOf(fn('a')).toEqualTypeOf<'a'>());

  test('#02 => keeps a number literal', () =>
    expectTypeOf(fn(1)).toEqualTypeOf<1>());

  test('#03 => keeps an object literal', () =>
    expectTypeOf(fn({ a: 1 })).toEqualTypeOf<{ readonly a: 1 }>());

  test('#04 => keeps an array literal', () =>
    expectTypeOf(fn([1, 2])).toEqualTypeOf<readonly [1, 2]>());
});
