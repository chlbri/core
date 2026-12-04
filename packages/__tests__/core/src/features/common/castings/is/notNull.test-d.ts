import * as _castings from '@bemedev/core/lib/globals/castings';

const fn = _castings.common.is.notNull;

describe('#01 => is not null', () => {
  test('#01 => is a non-null guard', () =>
    expectTypeOf(fn).toEqualTypeOf<(value: unknown) => value is {} | undefined>());

  test('#02 => returns a boolean', () =>
    expectTypeOf(fn(null)).toEqualTypeOf<boolean>());
});
