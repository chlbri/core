import * as _typings from '@bemedev/core/lib/globals/typings';

const omit = _typings.objects.omit.const;

describe('#01 => typings omit const', () => {
  test('#01 => removes a literal key', () =>
    expectTypeOf(omit({ a: 1, b: 2 }, 'a')).toEqualTypeOf<{ readonly b: 2 }>());

  test('#02 => keeps a literal copy without keys', () =>
    expectTypeOf(omit({ a: 1 } as const)).toEqualTypeOf<{ readonly a: 1 }>());

  test('#03 => removes multiple literal keys', () =>
    expectTypeOf(omit({ a: 1, b: 2, c: 3 } as const, 'a', 'c')).toEqualTypeOf<{
      readonly b: 2;
    }>());
});
