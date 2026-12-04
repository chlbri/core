import fn from '#core/features/common/typings/readonly/all';
import deep from '#core/features/common/typings/readonly/deep/all';
import is from '#core/features/common/typings/readonly/is';
import not from '#core/features/common/typings/readonly/not/all';

describe('#01 => typings readonly all', () => {
  test('#01 => main adds shallow readonly', () =>
    expectTypeOf(fn({ a: 1 })).toEqualTypeOf<{ readonly a: number }>());

  test('#02 => deep matches the standalone helper', () =>
    expectTypeOf(fn.deep).toEqualTypeOf<typeof deep>());

  test('#03 => not matches the standalone helper', () =>
    expectTypeOf(fn.not).toEqualTypeOf<typeof not>());

  test('#04 => is matches the standalone helper', () =>
    expectTypeOf(fn.is).toEqualTypeOf<typeof is>());

  test('#05 => is is true for a mutable object', () =>
    expectTypeOf(fn.is({ a: 1 })).toEqualTypeOf<true>());

  test('#06 => deep.not removes nested readonly', () =>
    expectTypeOf(
      fn.deep.not({ a: { b: 1 } } as { readonly a: { readonly b: number } }),
    ).toEqualTypeOf<{ a: { b: number } }>());
});
