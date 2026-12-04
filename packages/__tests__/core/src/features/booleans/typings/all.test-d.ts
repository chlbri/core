import * as _typings from '@bemedev/core/lib/globals/typings';

const typings = _typings.booleans;

type ExpectedTrue = object & {
  readonly forceCast: (_?: unknown) => true;
  readonly dynamic: <U extends true>(_?: U) => U;
  readonly is: <U>(_?: U) => U extends true ? true : false;
  readonly type: true;
} & ((_?: true) => true);

type ExpectedFalse = object & {
  readonly forceCast: (_?: unknown) => false;
  readonly dynamic: <U extends false>(_?: U) => U;
  readonly is: <U>(_?: U) => U extends false ? true : false;
  readonly type: false;
} & ((_?: false) => false);

type Expected = {
  readonly forceCast: <T extends boolean>(_: unknown) => T;
  readonly is: <T>(_: T) => T extends boolean ? true : false;
  readonly type: boolean;
  readonly true: ExpectedTrue;
  readonly false: ExpectedFalse;
} & (<T extends boolean>(_: T) => T);

describe('#01 => typings', () => {
  test('#01 => matches the expected type', () =>
    expectTypeOf(typings).toEqualTypeOf<Expected>());
  test('#02 => forceCast casts to true', () =>
    expectTypeOf(typings.forceCast<true>(0)).toEqualTypeOf<true>());
  test('#03 => forceCast casts to false', () =>
    expectTypeOf(typings.forceCast<false>(0)).toEqualTypeOf<false>());
  test('#04 => is accepts true', () =>
    expectTypeOf(typings.is(true)).toEqualTypeOf<true>());
  test('#05 => is rejects a number', () =>
    expectTypeOf(typings.is(0)).toEqualTypeOf<false>());
  test('#06 => type is boolean', () =>
    expectTypeOf(typings.type).toEqualTypeOf<boolean>());
  test('#07 => true helper matches', () =>
    expectTypeOf(typings.true).toEqualTypeOf<ExpectedTrue>());
  test('#08 => false helper matches', () =>
    expectTypeOf(typings.false).toEqualTypeOf<ExpectedFalse>());
  test('#09 => main preserves boolean', () =>
    expectTypeOf(typings(true)).toEqualTypeOf<true>());
  test('#10 => main explicit true', () =>
    expectTypeOf(typings<true>(true)).toEqualTypeOf<true>());
});
