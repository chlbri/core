import type { PrimitiveObject } from '@bemedev/core/lib/features/common/types';
import * as _typings from '@bemedev/core/lib/globals/typings';

const fn = _typings.common.primitive.object;

type Expected = {
  readonly forceCast: (_?: unknown) => PrimitiveObject;
  readonly dynamic: <U extends PrimitiveObject>(_?: U) => U;
  readonly is: <U>(_?: U) => U extends PrimitiveObject ? true : false;
  readonly type: PrimitiveObject;
} & ((_?: PrimitiveObject) => PrimitiveObject);

describe('#01 => typings primitive object', () => {
  test('#01 => matches the expected type', () =>
    expectTypeOf(fn).branded.toEqualTypeOf<Expected>());

  test('#02 => main yields PrimitiveObject', () =>
    expectTypeOf(fn({ a: 1 })).toEqualTypeOf<PrimitiveObject>());

  test('#03 => is accepts a nested object', () =>
    expectTypeOf(fn.is({ a: [1] })).toEqualTypeOf<true>());

  test('#04 => is rejects a function', () =>
    expectTypeOf(fn.is(() => 1)).toEqualTypeOf<false>());
});
