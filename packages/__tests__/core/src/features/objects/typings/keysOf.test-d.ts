import * as _typings from '@bemedev/core/lib/globals/typings';

const keys = _typings.objects.keys;

describe('#01 => typings keysOf', () => {
  test('#01 => yields a key array', () =>
    expectTypeOf(keys({ a: 1, b: 2 })).toEqualTypeOf<('a' | 'b')[]>());

  test('#02 => yields an empty key array', () =>
    expectTypeOf(keys({})).toEqualTypeOf<never[]>());

  test('#03 => unions the keys', () =>
    expectTypeOf(keys.union({ a: 1, b: 2 })).toEqualTypeOf<'a' | 'b'>());

  test('#04 => yields a single key union', () =>
    expectTypeOf(keys.union({ a: 1 })).toEqualTypeOf<'a'>());
});
