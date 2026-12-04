import * as _typings from '@bemedev/core/lib/globals/typings';

const by = _typings.objects.omit.by;

describe('#01 => typings omit by', () => {
  test('#01 => removes a value-typed property', () =>
    expectTypeOf(by<{ a: 1; b: 'x' }, [1]>({ a: 1, b: 'x' }, 1)).toEqualTypeOf<{
      b: 'x';
    }>());

  test('#02 => removes every matching property', () =>
    expectTypeOf(by<{ a: 1; b: 1 }, [1]>({ a: 1, b: 1 }, 1)).toEqualTypeOf<{}>());

  test('#03 => keeps everything without values', () =>
    expectTypeOf(by<{ a: 1 }, []>({ a: 1 })).toEqualTypeOf<{ a: 1 }>());

  test('#04 => removes several value types', () =>
    expectTypeOf(
      by<{ a: 1; b: 'x'; c: true }, [1 | 'x']>({ a: 1, b: 'x', c: true }, 1),
    ).toEqualTypeOf<{ c: true }>());
});
