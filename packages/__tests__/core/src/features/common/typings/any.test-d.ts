import * as _typings from '@bemedev/core/lib/globals/typings';

const fn = _typings.common.any;

type Expected = {
  readonly forceCast: (_?: unknown) => any;
  readonly dynamic: <U extends any>(_?: U) => U;
  readonly is: <U>(_?: U) => U extends any ? true : false;
  readonly type: any;
} & ((_?: any) => any);

describe('#01 => typings any', () => {
  test('#01 => matches the expected type', () =>
    expectTypeOf(fn).toMatchTypeOf<Expected>());

  test('#02 => main yields any', () => expectTypeOf(fn('a')).toEqualTypeOf<any>());

  test('#03 => forceCast yields any', () =>
    expectTypeOf(fn.forceCast(0)).toEqualTypeOf<any>());

  test('#04 => type is any', () => expectTypeOf(fn.type).toEqualTypeOf<any>());
});
