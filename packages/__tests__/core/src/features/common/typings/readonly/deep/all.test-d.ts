import fn from '#core/features/common/typings/readonly/deep/all';
import index from '#core/features/common/typings/readonly/deep/index';
import is from '#core/features/common/typings/readonly/deep/is';
import not from '#core/features/common/typings/readonly/deep/not/all';

describe('#01 => typings readonly deep all', () => {
  test('#01 => main makes nested properties readonly', () =>
    expectTypeOf(fn({ a: { b: 1 } })).toEqualTypeOf<{
      readonly a: { readonly b: number };
    }>());

  test('#02 => not matches the standalone helper', () =>
    expectTypeOf(fn.not).toEqualTypeOf<typeof not>());

  test('#03 => is matches the standalone helper', () =>
    expectTypeOf(fn.is).toEqualTypeOf<typeof is>());

  test('#04 => main matches the standalone helper', () =>
    expectTypeOf(fn).toMatchTypeOf<typeof index>());
});
