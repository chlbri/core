import * as _castings from '@bemedev/core/lib/globals/castings';

const fn = _castings.common.neverify;

describe('#01 => neverify cast', () => {
  test('#01 => keeps a number', () => expectTypeOf(fn(1)).toEqualTypeOf<number>());

  test('#02 => keeps a string literal', () =>
    expectTypeOf(fn('a')).toEqualTypeOf<string>());

  test('#03 => yields never for never', () =>
    expectTypeOf(fn<never>(null as never)).toEqualTypeOf<never>());

  test('#04 => keeps null', () => expectTypeOf(fn(null)).toEqualTypeOf<null>());
});
