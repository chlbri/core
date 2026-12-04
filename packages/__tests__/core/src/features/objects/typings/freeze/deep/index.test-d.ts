import * as _typings from '@bemedev/core/lib/globals/typings';

const deep = _typings.objects.freeze.deep;

describe('#01 => typings freeze deep', () => {
  test('#01 => makes nested properties readonly', () =>
    expectTypeOf(deep({ a: 1, n: { b: 'x' } })).toEqualTypeOf<{
      readonly a: number;
      readonly n: { readonly b: string };
    }>());

  test('#02 => keeps primitives unchanged', () =>
    expectTypeOf(deep<{ a: 1 }>({ a: 1 })).toEqualTypeOf<{ readonly a: 1 }>());

  test('#03 => keeps functions unchanged', () => {
    type T = { f: () => void };
    expectTypeOf(deep<T>({ f: () => {} })).toEqualTypeOf<{
      readonly f: () => void;
    }>();
  });
});
