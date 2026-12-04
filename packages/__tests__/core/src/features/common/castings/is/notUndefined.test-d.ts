import * as _castings from '@bemedev/core/lib/globals/castings';

const fn = _castings.common.is.notUndefined;

describe('#01 => is not undefined', () => {
  test('#01 => is a non-undefined guard', () =>
    expectTypeOf(fn).toEqualTypeOf<(value: unknown) => value is {} | null>());

  test('#02 => returns a boolean', () =>
    expectTypeOf(fn(undefined)).toEqualTypeOf<boolean>());
});
