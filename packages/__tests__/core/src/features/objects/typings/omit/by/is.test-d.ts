import * as _typings from '@bemedev/core/lib/globals/typings';

const by = _typings.objects.omit.by.is;

describe('#01 => typings omit by is', () => {
  const check = by<{ a: 1; b: 'x' }, [1]>({ a: 1, b: 'x' }, 1);

  test('#01 => accepts the omitted shape', () =>
    expectTypeOf(check<{ b: 'x' }>({ b: 'x' })).toEqualTypeOf<true>());

  test('#02 => rejects the full shape', () =>
    expectTypeOf(check<{ a: 1 }>({ a: 1 })).toEqualTypeOf<false>());

  test('#03 => accepts an empty shape when everything is omitted', () => {
    const checkAll = by<{ a: 1 }, [1]>({ a: 1 }, 1);
    expectTypeOf(checkAll<{}>({})).toEqualTypeOf<true>();
  });
});
