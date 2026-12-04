import * as _typings from '@bemedev/core/lib/globals/typings';

const strict = _typings.objects.require.strict;

describe('#01 => typings require strict', () => {
  test('#01 => requires the given keys', () =>
    expectTypeOf(strict<{ a?: 1 }, { a: 1 }>({}, { a: 1 })).toMatchTypeOf<{
      a: 1;
    }>());

  test('#02 => keeps the base keys', () =>
    expectTypeOf(
      strict<{ a?: 1; b: 2 }, { a: 1 }>({ b: 2 }, { a: 1 }),
    ).toMatchTypeOf<{ a: 1; b: 2 }>());

  test('#03 => keeps an empty requirement', () =>
    expectTypeOf(strict<{ a: 1 }, {}>({ a: 1 }, {})).toMatchTypeOf<{ a: 1 }>());
});
