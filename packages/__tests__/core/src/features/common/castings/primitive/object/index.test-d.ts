import fn from '#core/features/common/castings/primitive/object/index';
import type { PrimitiveObject } from '#core/features/common/types';

type Expected = {
  readonly forceCast: (arg: unknown) => PrimitiveObject;
  readonly dynamic: <U extends PrimitiveObject>(arg: U) => U;
} & ((arg: PrimitiveObject) => PrimitiveObject);

describe('#01 => primitive object cast', () => {
  test('#01 => matches the expected type', () =>
    expectTypeOf(fn).branded.toEqualTypeOf<Expected>());

  test('#02 => main yields PrimitiveObject', () =>
    expectTypeOf(fn({ a: 1 })).toEqualTypeOf<PrimitiveObject>());

  test('#03 => forceCast yields PrimitiveObject', () =>
    expectTypeOf(fn.forceCast(0)).toEqualTypeOf<PrimitiveObject>());
});
