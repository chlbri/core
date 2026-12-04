import * as _typings from '@bemedev/core/lib/globals/typings';

const _const = _typings.objects.require.const;

describe('#01 => typings require const', () => {
  test('#01 => intersects two literal objects', () =>
    expectTypeOf(_const({ a: 1 }, { b: 2 })).toMatchTypeOf<{ a: 1; b: 2 }>());

  test('#02 => keeps an empty extension', () =>
    expectTypeOf(_const({ a: 1 }, {})).toMatchTypeOf<{ a: 1 }>());

  test('#03 => intersects explicit literal types', () =>
    expectTypeOf(_const<{ a: 1 }, { b: 2 }>({ a: 1 }, { b: 2 })).toMatchTypeOf<{
      a: 1;
      b: 2;
    }>());
});
