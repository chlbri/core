import readonly from '#core/features/objects/typings/readonly/index';

describe('#01 => typings readonly', () => {
  test('#01 => makes properties readonly', () =>
    expectTypeOf(readonly({ a: 1 })).toEqualTypeOf<{ readonly a: number }>());

  test('#02 => keeps literals readonly', () =>
    expectTypeOf(readonly<{ a: 1; b: 'x' }>({ a: 1, b: 'x' })).toEqualTypeOf<{
      readonly a: 1;
      readonly b: 'x';
    }>());

  test('#03 => is shallow', () =>
    expectTypeOf(readonly({ a: { b: 1 } })).toEqualTypeOf<{
      readonly a: { b: number };
    }>());
});
