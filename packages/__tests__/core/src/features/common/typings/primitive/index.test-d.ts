import type { Primitive } from '@bemedev/core/lib/features/common/types';
import * as _typings from '@bemedev/core/lib/globals/typings';

const fn = _typings.common.primitive;

type Expected = {
  readonly forceCast: (_?: unknown) => Primitive;
  readonly dynamic: <U extends Primitive>(_?: U) => U;
  readonly is: <U>(_?: U) => U extends Primitive ? true : false;
  readonly type: Primitive;
} & ((_?: Primitive) => Primitive);

describe('#01 => typings primitive', () => {
  test('#01 => matches the expected type', () =>
    expectTypeOf(fn).toMatchTypeOf<Expected>());

  test('#02 => main yields Primitive', () =>
    expectTypeOf(fn('a')).toEqualTypeOf<Primitive>());

  test('#03 => is accepts a string', () =>
    expectTypeOf(fn.is('a')).toEqualTypeOf<true>());

  test('#04 => is rejects an object', () =>
    expectTypeOf(fn.is({})).toEqualTypeOf<false>());

  test('#05 => type is Primitive', () =>
    expectTypeOf(fn.type).toEqualTypeOf<Primitive>());
});
