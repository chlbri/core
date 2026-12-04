import * as _typings from '@bemedev/core/lib/globals/typings';

const by = _typings.objects.pick.by;

describe('#01 => typings pick by', () => {
  test('#01 => keeps a value-typed property', () =>
    expectTypeOf(by<{ a: 1; b: 'x' }, [1]>({ a: 1, b: 'x' }, 1)).toEqualTypeOf<{
      a: 1;
    }>());

  test('#02 => keeps every matching property', () =>
    expectTypeOf(by<{ a: 1; b: 1 }, [1]>({ a: 1, b: 1 }, 1)).toEqualTypeOf<{
      a: 1;
      b: 1;
    }>());

  test('#03 => keeps nothing without values', () =>
    expectTypeOf(by<{ a: 1 }, []>({ a: 1 })).toEqualTypeOf<{}>());

  test('#04 => keeps several value types', () =>
    expectTypeOf(
      by<{ a: 1; b: 'x'; c: true }, [1 | 'x']>({ a: 1, b: 'x', c: true }, 1),
    ).toEqualTypeOf<{ a: 1; b: 'x' }>());
});
