import * as _castings from '@bemedev/core/lib/globals/castings';

const fn = _castings.common.is.undefined;

describe('#01 => is undefined', () => {
  test('#01 => is an undefined guard', () =>
    expectTypeOf(fn).toEqualTypeOf<(value: unknown) => value is undefined>());

  test('#02 => returns a boolean', () =>
    expectTypeOf(fn(undefined)).toEqualTypeOf<boolean>());
});
