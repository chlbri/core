import * as _typings from '@bemedev/core/lib/globals/typings';

const is = _typings.objects.omit.by.const.is;

describe('#01 => typings omit by const is', () => {
  const check = is({ a: 1, b: 2 }, 1);

  test('#01 => accepts the omitted shape', () =>
    expectTypeOf(check<{ b: 2 }>({ b: 2 })).toEqualTypeOf<true>());

  test('#02 => accepts the full shape', () =>
    expectTypeOf(check<{ a: 1 }>({ a: 1 })).toEqualTypeOf<true>());

  test('#03 => accepts an empty shape when everything is omitted', () => {
    const checkAll = is({ a: 1 }, 1);
    expectTypeOf(checkAll<{}>({})).toEqualTypeOf<true>();
  });
});
