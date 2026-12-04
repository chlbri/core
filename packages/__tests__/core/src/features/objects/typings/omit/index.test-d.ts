import * as _typings from '@bemedev/core/lib/globals/typings';

const omit = _typings.objects.omit;

describe('#01 => typings omit', () => {
  test('#01 => removes a key', () =>
    expectTypeOf(omit({ a: 1, b: 2 }, 'a')).toEqualTypeOf<{ b: number }>());

  test('#02 => removes a literal key', () =>
    expectTypeOf(omit<{ a: 1; b: 2 }, ['a']>({ a: 1, b: 2 }, 'a')).toEqualTypeOf<{
      b: 2;
    }>());

  test('#03 => keeps everything without keys', () =>
    expectTypeOf(omit({ a: 1 })).toEqualTypeOf<{ a: number }>());

  test('#04 => removes multiple keys', () =>
    expectTypeOf(
      omit<{ a: 1; b: 2; c: 3 }, ['a', 'c']>({ a: 1, b: 2, c: 3 }, 'a', 'c'),
    ).toEqualTypeOf<{ b: 2 }>());

  test('#05 => removes a numeric key', () => {
    type T = { 0: 'a'; 1: 'b' };
    expectTypeOf(omit<T, [0]>({ 0: 'a', 1: 'b' }, 0)).toEqualTypeOf<{ 1: 'b' }>();
  });
});
