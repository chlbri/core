import * as _typings from '@bemedev/core/lib/globals/typings';

const by = _typings.objects.omit.by.const;

describe('#01 => typings omit by const', () => {
  test('#01 => removes a literal value', () =>
    expectTypeOf(by({ a: 1, b: 2 }, 1)).toEqualTypeOf<{}>());

  test('#02 => removes every matching literal', () =>
    expectTypeOf(by({ a: 1, b: 1 }, 1)).toEqualTypeOf<{}>());

  test('#03 => keeps everything without values', () =>
    expectTypeOf(by({ a: 1 })).toEqualTypeOf<{ readonly a: 1 }>());
});
