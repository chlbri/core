import * as _castings from '@bemedev/core/lib/globals/castings';

const fn = _castings.common.is;

describe('#01 => is all', () => {
  test('#01 => defined is a NonNullable guard', () =>
    expectTypeOf(fn.defined).toEqualTypeOf<
      <T>(value?: T) => value is NonNullable<T>
    >());

  test('#02 => null is a null guard', () =>
    expectTypeOf(fn.null).toEqualTypeOf<(value: unknown) => value is null>());

  test('#03 => nullish is a nullish guard', () =>
    expectTypeOf(fn.nullish).toEqualTypeOf<
      (value: unknown) => value is null | undefined
    >());

  test('#04 => symbol is a symbol guard', () =>
    expectTypeOf(fn.symbol).toEqualTypeOf<(value: unknown) => value is symbol>());

  test('#05 => undefined is an undefined guard', () =>
    expectTypeOf(fn.undefined).toEqualTypeOf<
      (value: unknown) => value is undefined
    >());

  test('#06 => notDefined narrows to an object', () =>
    expectTypeOf(fn.notDefined).toEqualTypeOf<(value: unknown) => value is {}>());
});
