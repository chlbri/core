import * as _typings from '@bemedev/core/lib/globals/typings';

const require = _typings.objects.require;

describe('#01 => typings require', () => {
  test('#01 => intersects two objects', () =>
    expectTypeOf(require({ a: 1 }, { b: 2 })).toMatchTypeOf<{
      a: number;
      b: number;
    }>());

  test('#02 => intersects literal objects', () =>
    expectTypeOf(require<{ a: 1 }, { b: 2 }>({ a: 1 }, { b: 2 })).toMatchTypeOf<{
      a: 1;
      b: 2;
    }>());

  test('#03 => keeps an empty extension', () =>
    expectTypeOf(require<{ a: 1 }, {}>({ a: 1 }, {})).toMatchTypeOf<{ a: 1 }>());
});
