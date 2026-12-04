import * as _typings from '@bemedev/core/lib/globals/typings';

const _true = _typings.booleans.true;

type Expected = object & {
  readonly forceCast: (_?: unknown) => true;
  readonly dynamic: <U extends true>(_?: U) => U;
  readonly is: <U>(_?: U) => U extends true ? true : false;
  readonly type: true;
} & ((_?: true) => true);

describe('#01 => true', () => {
  test('#01 => matches the expected type', () =>
    expectTypeOf(_true).toEqualTypeOf<Expected>());
  test('#02 => type is true', () => expectTypeOf(_true.type).toEqualTypeOf<true>());
  test('#03 => main returns true', () =>
    expectTypeOf(_true()).toEqualTypeOf<true>());
  test('#04 => main with true returns true', () =>
    expectTypeOf(_true(true)).toEqualTypeOf<true>());
  test('#05 => forceCast returns true', () =>
    expectTypeOf(_true.forceCast(0)).toEqualTypeOf<true>());
  test('#06 => dynamic returns true', () =>
    expectTypeOf(_true.dynamic(true)).toEqualTypeOf<true>());
  test('#07 => is with true is boolean', () =>
    expectTypeOf(_true.is(true)).toEqualTypeOf<boolean>());
  test('#08 => explicit is true', () =>
    expectTypeOf(_true.is<true>(true)).toEqualTypeOf<true>());
  test('#09 => explicit is false', () =>
    expectTypeOf(_true.is<false>(false)).toEqualTypeOf<false>());
});
