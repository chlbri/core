import * as _typings from '@bemedev/core/lib/globals/typings';

const values = _typings.objects.values;

describe('#01 => typings values', () => {
  test('#01 => yields a value array', () =>
    expectTypeOf(values({ a: 1, b: 'x' })).toEqualTypeOf<(number | string)[]>());

  test('#02 => unions the values', () =>
    expectTypeOf(values.union({ a: 1, b: 'x' })).toEqualTypeOf<number | string>());

  test('#03 => yields a literal value array', () =>
    expectTypeOf(values<{ a: 1 }>({ a: 1 })).toEqualTypeOf<1[]>());

  test('#04 => yields a single value union', () =>
    expectTypeOf(values.union({ a: 1 })).toEqualTypeOf<number>());
});
