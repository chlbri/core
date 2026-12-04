import fn from '#core/features/common/castings/readonly/all';
import deep from '#core/features/common/castings/readonly/deep/all';
import not from '#core/features/common/castings/readonly/not';

describe('#01 => readonly all', () => {
  test('#01 => main adds shallow readonly', () =>
    expectTypeOf(fn({ a: 1 })).toEqualTypeOf<{ readonly a: number }>());

  test('#02 => deep matches the standalone helper', () =>
    expectTypeOf(fn.deep).toEqualTypeOf<typeof deep>());

  test('#03 => not matches the standalone helper', () =>
    expectTypeOf(fn.not).toEqualTypeOf<typeof not>());

  test('#04 => deep.not removes nested readonly', () =>
    expectTypeOf(fn.deep.not({ a: { b: 1 } } as const)).toEqualTypeOf<{
      a: { b: 1 };
    }>());
});
