import * as _typings from '@bemedev/core/lib/globals/typings';

const tuple = _typings.arrays.tuple;

describe('#01 => typings tuple aggregate', () => {
  describe('#01 => callable', () => {
    test('#01 => captures a tuple', () =>
      expectTypeOf(tuple(1, 'a')).toEqualTypeOf<readonly [1, 'a']>());

    test('#02 => captures an empty tuple', () =>
      expectTypeOf(tuple()).toEqualTypeOf<readonly []>());
  });

  describe('#02 => number', () => {
    test('#01 => repeats a value', () =>
      expectTypeOf(tuple.number('a', 2)).toEqualTypeOf<['a', 'a']>());

    test('#02 => zero repetitions', () =>
      expectTypeOf(tuple.number(1, 0)).toEqualTypeOf<[]>());
  });

  describe('#03 => is', () => {
    test('#01 => readonly tuple is true', () =>
      expectTypeOf(tuple.is([1, 2])).toEqualTypeOf<true>());

    test('#02 => non-array is false', () =>
      expectTypeOf(tuple.is('a')).toEqualTypeOf<false>());
  });
});
