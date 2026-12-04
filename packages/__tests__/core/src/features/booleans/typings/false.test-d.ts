import * as _typings from '@bemedev/core/lib/globals/typings';

const _false = _typings.booleans.false;

type Expected = object & {
  readonly forceCast: (_?: unknown) => false;
  readonly dynamic: <U extends false>(_?: U) => U;
  readonly is: <U>(_?: U) => U extends false ? true : false;
  readonly type: false;
} & ((_?: false) => false);

describe('#01 => false', () => {
  test('#01 => matches the expected type', () =>
    expectTypeOf(_false).toEqualTypeOf<Expected>());
  test('#02 => type is false', () =>
    expectTypeOf(_false.type).toEqualTypeOf<false>());
  test('#03 => main returns false', () =>
    expectTypeOf(_false()).toEqualTypeOf<false>());
  test('#04 => main with false returns false', () =>
    expectTypeOf(_false(false)).toEqualTypeOf<false>());
  test('#05 => forceCast returns false', () =>
    expectTypeOf(_false.forceCast(0)).toEqualTypeOf<false>());
  test('#06 => dynamic returns false', () =>
    expectTypeOf(_false.dynamic(false)).toEqualTypeOf<false>());
  test('#07 => is with false is boolean', () =>
    expectTypeOf(_false.is(false)).toEqualTypeOf<boolean>());
  test('#08 => explicit is false', () =>
    expectTypeOf(_false.is<false>(false)).toEqualTypeOf<true>());
  test('#09 => explicit is true', () =>
    expectTypeOf(_false.is<true>(true)).toEqualTypeOf<false>());
});
