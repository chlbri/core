import * as _typings from '@bemedev/core/lib/globals/typings';

const freeze = _typings.objects.freeze;

describe('#01 => typings freeze', () => {
  test('#01 => makes properties readonly', () =>
    expectTypeOf(freeze({ a: 1 })).toEqualTypeOf<{ readonly a: number }>());

  test('#02 => keeps literals readonly', () =>
    expectTypeOf(freeze<{ a: 1; b: 'x' }>({ a: 1, b: 'x' })).toEqualTypeOf<{
      readonly a: 1;
      readonly b: 'x';
    }>());

  test('#03 => is shallow', () =>
    expectTypeOf(freeze({ a: { b: 1 } })).toEqualTypeOf<{
      readonly a: { b: number };
    }>());
});
