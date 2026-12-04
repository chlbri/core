import * as _typings from '@bemedev/core/lib/globals/typings';

const multiply = _typings.arrays.tuple.number;

describe('#01 => typings tuple multiply', () => {
  test('#01 => repeats a literal', () =>
    expectTypeOf(multiply('a', 3)).toEqualTypeOf<['a', 'a', 'a']>());

  test('#02 => zero repetitions', () =>
    expectTypeOf(multiply('a', 0)).toEqualTypeOf<[]>());

  test('#03 => repeats a boolean', () =>
    expectTypeOf(multiply(true, 2)).toEqualTypeOf<[true, true]>());
});

describe('#02 => typings tuple multiply is', () => {
  test('#01 => matching tuple is true', () =>
    expectTypeOf(
      multiply.is<string, 2>()(['a', 'b'] as [string, string]),
    ).toEqualTypeOf<true>());

  test('#02 => non-matching tuple is false', () =>
    expectTypeOf(multiply.is<string, 2>()(['a'])).toEqualTypeOf<false>());
});
