import type { PrimitiveObject } from '#types';
import { isPrimitiveObject } from '#utils/is/primitive.object';

describe('#01 => isPrimitiveObject types', () => {
  test('#01 => returns a primitive object guard', () =>
    expectTypeOf(isPrimitiveObject).toEqualTypeOf<
      (object?: unknown) => object is PrimitiveObject
    >());

  test('#02 => narrows an unknown value', () => {
    const value: unknown = { a: 1 };
    if (isPrimitiveObject(value)) {
      expectTypeOf(value).toEqualTypeOf<PrimitiveObject>();
    }
  });

  test('#03 => accepts a primitive', () =>
    expectTypeOf<PrimitiveObject>().toMatchTypeOf<PrimitiveObject>());

  test('#04 => includes object literals', () =>
    expectTypeOf<{ a: 1 }>().toMatchTypeOf<PrimitiveObject>());

  test('#05 => includes nested arrays', () =>
    expectTypeOf<number[][][]>().toMatchTypeOf<PrimitiveObject>());
});
