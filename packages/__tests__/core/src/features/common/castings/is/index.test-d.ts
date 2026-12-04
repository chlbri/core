import * as _castings from '@bemedev/core/lib/globals/castings';

const defined = _castings.common.is.defined;
const fn = _castings.common.is.defined;

describe('#01 => is index', () => {
  test('#01 => matches the defined guard', () =>
    expectTypeOf(fn).toEqualTypeOf<typeof defined>());

  test('#02 => is a NonNullable guard', () =>
    expectTypeOf(fn).toEqualTypeOf<<T>(value?: T) => value is NonNullable<T>>());
});
