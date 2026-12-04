import fn from '#core/features/common/castings/primitive/index';
import type { Primitive } from '#core/features/common/types';

type Expected = {
  readonly forceCast: (arg: unknown) => Primitive;
  readonly dynamic: <U extends Primitive>(arg: U) => U;
} & ((arg: Primitive) => Primitive);

describe('#01 => primitive cast', () => {
  test('#01 => matches the expected type', () =>
    expectTypeOf(fn).branded.toEqualTypeOf<Expected>());

  test('#02 => main yields Primitive', () =>
    expectTypeOf(fn('a')).toEqualTypeOf<Primitive>());

  test('#03 => forceCast yields Primitive', () =>
    expectTypeOf(fn.forceCast(0)).toEqualTypeOf<Primitive>());

  test('#04 => dynamic keeps a literal', () =>
    expectTypeOf(fn.dynamic('a' as const)).toEqualTypeOf<'a'>());
});
