import * as _typings from '@bemedev/core/lib/globals/typings';

const is = _typings.objects.omit.is;

describe('#01 => typings omit is', () => {
  const check = is({ a: 1, b: 2 }, 'a');

  test('#01 => accepts the omitted shape', () =>
    expectTypeOf(check({ b: 2 })).toEqualTypeOf<true>());

  test('#02 => rejects the full shape', () =>
    expectTypeOf(check({ a: 1 })).toEqualTypeOf<false>());

  test('#03 => rejects an unrelated shape', () =>
    expectTypeOf(check({ c: 3 })).toEqualTypeOf<false>());

  test('#04 => accepts an empty shape when everything is omitted', () => {
    const checkAll = is<{ a: 1 }, ['a']>({ a: 1 }, 'a');
    expectTypeOf(checkAll({})).toEqualTypeOf<true>();
  });
});
