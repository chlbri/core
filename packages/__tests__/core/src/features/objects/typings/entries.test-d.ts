import * as _typings from '@bemedev/core/lib/globals/typings';

const entries = _typings.objects.entries;

describe('#01 => typings entries', () => {
  test('#01 => yields an entry array', () =>
    expectTypeOf(entries({ a: 1, b: 'x' })).toEqualTypeOf<
      ['a' | 'b', number | string][]
    >());

  test('#02 => yields a literal entry array', () =>
    expectTypeOf(entries<{ a: 1 }>({ a: 1 })).toEqualTypeOf<['a', 1][]>());
});
