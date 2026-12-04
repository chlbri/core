import type { ExpandFn_F, GetObject, TypedArgs } from '#utils/index';
import {
  PRIMITIVES,
  _unknown,
  castFn,
  expandFn,
  identity,
  isFn,
  isInstance,
  isPlainObject,
  isPrimitive,
  isPrimitiveObject,
  isTypeFn,
  mergeIs,
  typeFn,
} from '#utils/index';

describe('#01 => barrel values', () => {
  test('#01 => _unknown is a function', () => expectTypeOf(_unknown).toBeFunction());

  test('#02 => castFn is a function', () => expectTypeOf(castFn).toBeFunction());

  test('#03 => expandFn is a function', () => expectTypeOf(expandFn).toBeFunction());

  test('#04 => identity is a function', () => expectTypeOf(identity).toBeFunction());

  test('#05 => typeFn is a function', () => expectTypeOf(typeFn).toBeFunction());

  test('#06 => isFn is a function', () => expectTypeOf(isFn).toBeFunction());

  test('#07 => isTypeFn is a function', () => expectTypeOf(isTypeFn).toBeFunction());

  test('#08 => isInstance is a function', () =>
    expectTypeOf(isInstance).toBeFunction());

  test('#09 => mergeIs is a function', () => expectTypeOf(mergeIs).toBeFunction());

  test('#10 => isPlainObject is a function', () =>
    expectTypeOf(isPlainObject).toBeFunction());

  test('#11 => isPrimitive is a function', () =>
    expectTypeOf(isPrimitive).toBeFunction());

  test('#12 => isPrimitiveObject is a function', () =>
    expectTypeOf(isPrimitiveObject).toBeFunction());

  test('#13 => PRIMITIVES is a readonly tuple', () =>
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
});

describe('#02 => barrel types', () => {
  test('#01 => GetObject resolves', () =>
    expectTypeOf<GetObject<() => void>>().toEqualTypeOf<{}>());

  test('#02 => TypedArgs resolves', () =>
    expectTypeOf<TypedArgs<() => void>>().toEqualTypeOf<[main: () => void]>());

  test('#03 => ExpandFn_F resolves', () =>
    expectTypeOf(expandFn).toEqualTypeOf<ExpandFn_F>());
});
