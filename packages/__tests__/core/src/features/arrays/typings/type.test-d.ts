import * as _typings from '@bemedev/core/lib/globals/typings';

const type_ = _typings.arrays.type;

describe('#01 => typings type', () => {
  test('#01 => is the unknown array type', () =>
    expectTypeOf(type_).toEqualTypeOf<unknown[]>());

  test('#02 => equals a mutable unknown array', () =>
    expectTypeOf<typeof type_>().toEqualTypeOf<Array<unknown>>());
});
