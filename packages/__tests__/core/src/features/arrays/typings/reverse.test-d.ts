import * as _typings from '@bemedev/core/lib/globals/typings';

const reverse = _typings.arrays.reverse;

describe('#01 => typings reverse', () => {
  test('#01 => reverses a literal tuple', () =>
    expectTypeOf(reverse<[1, 2, 3]>(1, 2, 3)).toEqualTypeOf<[3, 2, 1]>());

  test('#02 => reverses a two-element tuple', () =>
    expectTypeOf(reverse<['a', 'b']>('a', 'b')).toEqualTypeOf<['b', 'a']>());

  test('#03 => keeps an array type', () =>
    expectTypeOf(reverse<string[]>('a', 'b')).toEqualTypeOf<string[]>());
});
