import * as _typings from '@bemedev/core/lib/globals/typings';

const _index = _typings.booleans;

describe('#01 => index', () => {
  test('#01 => matches the expected signature', () =>
    expectTypeOf(_index).toExtend<<T extends boolean>(_: T) => T>());
  test('#02 => preserves true as boolean', () =>
    expectTypeOf(_index(true)).toEqualTypeOf<true>());
  test('#03 => preserves false as boolean', () =>
    expectTypeOf(_index(false)).toEqualTypeOf<false>());
  test('#04 => explicit true', () =>
    expectTypeOf(_index<true>(true)).toEqualTypeOf<true>());
  test('#05 => explicit false', () =>
    expectTypeOf(_index<false>(false)).toEqualTypeOf<false>());
});
