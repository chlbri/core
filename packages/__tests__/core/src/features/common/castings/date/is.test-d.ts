import * as _castings from '@bemedev/core/lib/globals/castings';

const fn = _castings.common.date.is;

describe('#01 => date is guard', () => {
  test('#01 => is a DateConstructor guard', () =>
    expectTypeOf(fn).toEqualTypeOf<(value?: unknown) => value is DateConstructor>());

  test('#02 => accepts a Date', () =>
    expectTypeOf(fn(new Date())).toEqualTypeOf<boolean>());

  test('#03 => narrows a value', () => {
    const value: unknown = new Date();
    expectTypeOf(fn(value) ? value : null).toEqualTypeOf<DateConstructor | null>();
  });
});
