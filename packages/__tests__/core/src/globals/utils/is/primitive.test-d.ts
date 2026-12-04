import type { Primitive } from '#types';
import { PRIMITIVES, isPrimitive } from '#utils/is/primitive';

describe('#01 => isPrimitive types', () => {
  test('#01 => returns a primitive guard', () =>
    expectTypeOf(isPrimitive).toEqualTypeOf<
      (value?: unknown) => value is Primitive
    >());

  test('#02 => narrows an unknown value', () => {
    const value: unknown = 'a';
    if (isPrimitive(value)) expectTypeOf(value).toEqualTypeOf<Primitive>();
  });

  test('#03 => includes null', () =>
    expectTypeOf<null>().toMatchTypeOf<Primitive>());

  test('#04 => includes undefined', () =>
    expectTypeOf<undefined>().toMatchTypeOf<Primitive>());

  test('#05 => excludes bigint', () =>
    expectTypeOf<bigint>().not.toMatchTypeOf<Primitive>());
});

describe('#02 => PRIMITIVES types', () => {
  test('#01 => is the readonly tuple', () =>
    expectTypeOf(PRIMITIVES).toEqualTypeOf<
      readonly [
        'string',
        'number',
        'boolean',
        'bigint',
        'symbol',
        'undefined',
        'null',
      ]
    >());

  test('#02 => has seven elements', () =>
    expectTypeOf(PRIMITIVES.length).toEqualTypeOf<7>());
});
