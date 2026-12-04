import * as _typings from '@bemedev/core/lib/globals/typings';

const reverse = _typings.objects.reverse;

describe('#01 => typings reverse', () => {
  test('#01 => swaps keys and values', () =>
    expectTypeOf(reverse<{ a: 'x'; b: 'y' }>({ a: 'x', b: 'y' })).toEqualTypeOf<{
      x: 'a';
      y: 'b';
    }>());

  test('#02 => keeps a single pair', () =>
    expectTypeOf(reverse<{ a: 'x' }>({ a: 'x' })).toEqualTypeOf<{ x: 'a' }>());

  test('#03 => keeps an empty record', () =>
    expectTypeOf(reverse<{}>({})).toEqualTypeOf<{}>());
});
