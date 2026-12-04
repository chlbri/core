import * as _castings from '@bemedev/core/lib/globals/castings';

const fn = _castings.common.is.nullish;

describe('#01 => is nullish', () => {
  test('#01 => is a nullish guard', () =>
    expectTypeOf(fn).toEqualTypeOf<(value: unknown) => value is null | undefined>());

  test('#02 => returns a boolean', () =>
    expectTypeOf(fn(undefined)).toEqualTypeOf<boolean>());
});
