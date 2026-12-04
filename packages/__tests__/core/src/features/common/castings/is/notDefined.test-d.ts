import * as _castings from '@bemedev/core/lib/globals/castings';

const fn = _castings.common.is.notDefined;

describe('#01 => is not defined', () => {
  test('#01 => is a non-nullish guard', () =>
    expectTypeOf(fn).toEqualTypeOf<(value: unknown) => value is {}>());

  test('#02 => returns a boolean', () =>
    expectTypeOf(fn(null)).toEqualTypeOf<boolean>());
});
