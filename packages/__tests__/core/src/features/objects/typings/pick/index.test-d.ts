import * as _typings from '@bemedev/core/lib/globals/typings';

const pick = _typings.objects.pick;

describe('#01 => typings pick', () => {
  test('#01 => keeps a key', () =>
    expectTypeOf(pick({ a: 1, b: 2 }, 'a')).toEqualTypeOf<{ a: number }>());

  test('#02 => keeps a literal key', () =>
    expectTypeOf(pick<{ a: 1; b: 2 }, 'a'>({ a: 1, b: 2 }, 'a')).toEqualTypeOf<{
      a: 1;
    }>());

  test('#03 => keeps nothing without keys', () =>
    expectTypeOf(pick<{ a: 1; b: 2 }, never>({ a: 1, b: 2 })).toEqualTypeOf<{}>());

  test('#04 => keeps multiple keys', () =>
    expectTypeOf(
      pick<{ a: 1; b: 2; c: 3 }, 'a' | 'c'>({ a: 1, b: 2, c: 3 }, 'a', 'c'),
    ).toEqualTypeOf<{ a: 1; c: 3 }>());
});
