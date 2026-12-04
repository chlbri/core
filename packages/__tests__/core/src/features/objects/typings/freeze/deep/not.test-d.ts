import * as _typings from '@bemedev/core/lib/globals/typings';

const not = _typings.objects.freeze.deep.not;

describe('#01 => typings freeze deep not', () => {
  test('#01 => removes readonly recursively', () =>
    expectTypeOf(
      not<{ readonly a: 1; readonly n: { readonly b: 2 } }>({ a: 1, n: { b: 2 } }),
    ).toEqualTypeOf<{ a: 1; n: { b: 2 } }>());

  test('#02 => keeps a mutable object', () =>
    expectTypeOf(not({ a: 1, n: { b: 2 } })).toEqualTypeOf<{
      a: number;
      n: { b: number };
    }>());

  test('#03 => keeps functions unchanged', () => {
    type T = { readonly f: () => void };
    expectTypeOf(not<T>({ f: () => {} })).toEqualTypeOf<{ f: () => void }>();
  });
});
