import * as _typings from '@bemedev/core/lib/globals/typings';

const hasKeys = _typings.objects.hasKeys;

describe('#01 => typings hasKeys', () => {
  test('#01 => yields true for known keys', () =>
    expectTypeOf(hasKeys({ a: 1, b: 2 }, 'a', 'b')).toEqualTypeOf<true>());

  test('#02 => yields false for an unknown key', () =>
    expectTypeOf(hasKeys({ a: 1 }, 'z')).toEqualTypeOf<false>());

  test('#03 => yields true without keys', () =>
    expectTypeOf(hasKeys({ a: 1 })).toEqualTypeOf<true>());

  test('#04 => yields false for a mixed key set', () =>
    expectTypeOf(hasKeys({ a: 1 }, 'a', 'z')).toEqualTypeOf<false>());
});
